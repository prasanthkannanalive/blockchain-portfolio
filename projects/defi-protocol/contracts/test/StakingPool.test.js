const { expect } = require("chai");
const { ethers } = require("hardhat");
const { time } = require("@nomicfoundation/hardhat-network-helpers");

describe("DeFi Staking Protocol", function () {
  let stakingToken, rewardToken, stakingPool;
  let owner, addr1, addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    
    const StakingToken = await ethers.getContractFactory("StakingToken");
    stakingToken = await StakingToken.deploy();
    await stakingToken.waitForDeployment();
    
    rewardToken = await StakingToken.deploy();
    await rewardToken.waitForDeployment();
    
    const rewardRate = ethers.parseEther("0.0000001");
    const StakingPool = await ethers.getContractFactory("StakingPool");
    stakingPool = await StakingPool.deploy(
      await stakingToken.getAddress(),
      await rewardToken.getAddress(),
      rewardRate
    );
    await stakingPool.waitForDeployment();
    
    // Mint tokens to users
    await stakingToken.mint(addr1.address, ethers.parseEther("1000"));
    await stakingToken.mint(addr2.address, ethers.parseEther("1000"));
    
    // Mint reward tokens to pool
    await rewardToken.mint(await stakingPool.getAddress(), ethers.parseEther("10000"));
    
    // Approve staking pool
    await stakingToken.connect(addr1).approve(await stakingPool.getAddress(), ethers.MaxUint256);
    await stakingToken.connect(addr2).approve(await stakingPool.getAddress(), ethers.MaxUint256);
  });

  describe("Staking", function () {
    it("Should stake tokens successfully", async function () {
      await stakingPool.connect(addr1).stake(ethers.parseEther("100"));
      
      const stakerInfo = await stakingPool.getStakerInfo(addr1.address);
      expect(stakerInfo.stakedAmount).to.equal(ethers.parseEther("100"));
    });

    it("Should not stake zero amount", async function () {
      await expect(
        stakingPool.connect(addr1).stake(0)
      ).to.be.revertedWith("Amount must be greater than 0");
    });

    it("Should update total staked", async function () {
      await stakingPool.connect(addr1).stake(ethers.parseEther("100"));
      await stakingPool.connect(addr2).stake(ethers.parseEther("200"));
      
      const totalStaked = await stakingPool.getTotalStaked();
      expect(totalStaked).to.equal(ethers.parseEther("300"));
    });
  });

  describe("Rewards", function () {
    it("Should accrue rewards over time", async function () {
      await stakingPool.connect(addr1).stake(ethers.parseEther("100"));
      
      await time.increase(3600); // 1 hour
      
      const stakerInfo = await stakingPool.getStakerInfo(addr1.address);
      expect(stakerInfo.pendingRewards).to.be.gt(0);
    });

    it("Should claim rewards successfully", async function () {
      await stakingPool.connect(addr1).stake(ethers.parseEther("100"));
      
      await time.increase(3600); // 1 hour
      
      const balanceBefore = await rewardToken.balanceOf(addr1.address);
      await stakingPool.connect(addr1).claimRewards();
      const balanceAfter = await rewardToken.balanceOf(addr1.address);
      
      expect(balanceAfter).to.be.gt(balanceBefore);
    });

    it("Should not claim zero rewards", async function () {
      await expect(
        stakingPool.connect(addr1).claimRewards()
      ).to.be.revertedWith("No rewards to claim");
    });
  });

  describe("Unstaking", function () {
    it("Should unstake tokens successfully", async function () {
      await stakingPool.connect(addr1).stake(ethers.parseEther("100"));
      
      await time.increase(3600); // 1 hour
      
      const balanceBefore = await stakingToken.balanceOf(addr1.address);
      await stakingPool.connect(addr1).unstake(ethers.parseEther("50"));
      const balanceAfter = await stakingToken.balanceOf(addr1.address);
      
      expect(balanceAfter - balanceBefore).to.equal(ethers.parseEther("50"));
    });

    it("Should not unstake more than staked", async function () {
      await stakingPool.connect(addr1).stake(ethers.parseEther("100"));
      
      await expect(
        stakingPool.connect(addr1).unstake(ethers.parseEther("200"))
      ).to.be.revertedWith("Insufficient staked amount");
    });

    it("Should claim rewards on unstake", async function () {
      await stakingPool.connect(addr1).stake(ethers.parseEther("100"));
      
      await time.increase(3600); // 1 hour
      
      const rewardBalanceBefore = await rewardToken.balanceOf(addr1.address);
      await stakingPool.connect(addr1).unstake(ethers.parseEther("50"));
      const rewardBalanceAfter = await rewardToken.balanceOf(addr1.address);
      
      expect(rewardBalanceAfter).to.be.gt(rewardBalanceBefore);
    });
  });

  describe("APY Calculation", function () {
    it("Should calculate APY correctly", async function () {
      await stakingPool.connect(addr1).stake(ethers.parseEther("100"));
      
      const apy = await stakingPool.calculateAPY();
      expect(apy).to.be.gt(0);
    });

    it("Should return 0 APY when no stakers", async function () {
      const apy = await stakingPool.calculateAPY();
      expect(apy).to.equal(0);
    });
  });

  describe("Owner Functions", function () {
    it("Should allow owner to deposit rewards", async function () {
      await rewardToken.mint(owner.address, ethers.parseEther("1000"));
      await rewardToken.approve(await stakingPool.getAddress(), ethers.MaxUint256);
      
      const balanceBefore = await rewardToken.balanceOf(await stakingPool.getAddress());
      await stakingPool.depositRewards(ethers.parseEther("500"));
      const balanceAfter = await rewardToken.balanceOf(await stakingPool.getAddress());
      
      expect(balanceAfter - balanceBefore).to.equal(ethers.parseEther("500"));
    });

    it("Should allow owner to set reward rate", async function () {
      const newRate = ethers.parseEther("0.0000002");
      await stakingPool.setRewardRate(newRate);
      
      expect(await stakingPool.rewardRate()).to.equal(newRate);
    });

    it("Should not allow non-owner to set reward rate", async function () {
      await expect(
        stakingPool.connect(addr1).setRewardRate(ethers.parseEther("0.0000002"))
      ).to.be.reverted;
    });

    it("Should allow emergency withdraw", async function () {
      await stakingPool.connect(addr1).stake(ethers.parseEther("100"));
      
      const balanceBefore = await stakingToken.balanceOf(owner.address);
      await stakingPool.emergencyWithdraw();
      const balanceAfter = await stakingToken.balanceOf(owner.address);
      
      expect(balanceAfter).to.be.gt(balanceBefore);
    });
  });

  describe("Query Functions", function () {
    it("Should return staker count", async function () {
      await stakingPool.connect(addr1).stake(ethers.parseEther("100"));
      await stakingPool.connect(addr2).stake(ethers.parseEther("200"));
      
      const count = await stakingPool.getStakerCount();
      expect(count).to.equal(2);
    });

    it("Should return staking duration", async function () {
      await stakingPool.connect(addr1).stake(ethers.parseEther("100"));
      
      await time.increase(3600); // 1 hour
      
      const stakerInfo = await stakingPool.getStakerInfo(addr1.address);
      expect(stakerInfo.stakingDuration).to.be.gte(3600);
    });
  });
});
