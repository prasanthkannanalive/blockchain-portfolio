const hre = require("hardhat");

async function main() {
  console.log("Deploying DeFi Staking Protocol contracts...");

  // Deploy Staking Token
  console.log("Deploying StakingToken contract...");
  const StakingToken = await hre.ethers.getContractFactory("StakingToken");
  const stakingToken = await StakingToken.deploy();
  await stakingToken.waitForDeployment();
  const stakingTokenAddress = await stakingToken.getAddress();
  console.log("StakingToken contract deployed to:", stakingTokenAddress);

  // Deploy Reward Token (using same token for simplicity)
  console.log("Deploying RewardToken contract...");
  const rewardToken = await StakingToken.deploy();
  await rewardToken.waitForDeployment();
  const rewardTokenAddress = await rewardToken.getAddress();
  console.log("RewardToken contract deployed to:", rewardTokenAddress);

  // Deploy Staking Pool
  // Reward rate: 1e18 means 1 token per second per staked token (very high for demo)
  const rewardRate = hre.ethers.parseEther("0.0000001"); // More reasonable rate
  console.log("Deploying StakingPool contract...");
  const StakingPool = await hre.ethers.getContractFactory("StakingPool");
  const stakingPool = await StakingPool.deploy(
    stakingTokenAddress,
    rewardTokenAddress,
    rewardRate
  );
  await stakingPool.waitForDeployment();
  const stakingPoolAddress = await stakingPool.getAddress();
  console.log("StakingPool contract deployed to:", stakingPoolAddress);

  // Wait for block confirmations
  console.log("Waiting for block confirmations...");
  await stakingToken.deploymentTransaction().wait(5);
  await rewardToken.deploymentTransaction().wait(5);
  await stakingPool.deploymentTransaction().wait(5);

  console.log("Deployment confirmed!");
  console.log("Staking Token Address:", stakingTokenAddress);
  console.log("Reward Token Address:", rewardTokenAddress);
  console.log("Staking Pool Address:", stakingPoolAddress);

  // Mint some reward tokens to the pool
  console.log("Minting reward tokens to the pool...");
  const mintAmount = hre.ethers.parseEther("10000");
  await rewardToken.mint(stakingPoolAddress, mintAmount);
  console.log("Minted", hre.ethers.formatEther(mintAmount), "reward tokens to the pool");

  // Verify contracts on Etherscan (if API key is provided)
  if (process.env.ETHERSCAN_API_KEY) {
    console.log("Verifying contracts on Etherscan...");
    try {
      await hre.run("verify:verify", {
        address: stakingTokenAddress,
        constructorArguments: [],
      });
      console.log("StakingToken contract verified!");
    } catch (error) {
      console.error("StakingToken verification failed:", error.message);
    }

    try {
      await hre.run("verify:verify", {
        address: rewardTokenAddress,
        constructorArguments: [],
      });
      console.log("RewardToken contract verified!");
    } catch (error) {
      console.error("RewardToken verification failed:", error.message);
    }

    try {
      await hre.run("verify:verify", {
        address: stakingPoolAddress,
        constructorArguments: [stakingTokenAddress, rewardTokenAddress, rewardRate],
      });
      console.log("StakingPool contract verified!");
    } catch (error) {
      console.error("StakingPool verification failed:", error.message);
    }
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
