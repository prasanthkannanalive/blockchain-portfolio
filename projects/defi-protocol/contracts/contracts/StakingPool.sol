// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract StakingPool is ReentrancyGuard, Ownable {
    using SafeERC20 for IERC20;

    struct Staker {
        uint256 stakedAmount;
        uint256 rewardsEarned;
        uint256 lastRewardTime;
        uint256 stakingStartTime;
    }

    IERC20 public stakingToken;
    IERC20 public rewardToken;

    mapping(address => Staker) public stakers;
    address[] public stakerList;

    uint256 public totalStaked;
    uint256 public rewardRate; // Rewards per second per token (scaled by 1e18)
    uint256 public lastUpdateTime;
    uint256 public rewardPerTokenStored;

    uint256 private constant REWARD_PRECISION = 1e18;

    event Staked(address indexed staker, uint256 amount);
    event Unstaked(address indexed staker, uint256 amount);
    event RewardsClaimed(address indexed staker, uint256 amount);
    event RewardsDeposited(address indexed depositor, uint256 amount);
    event RewardRateUpdated(uint256 newRate);
    event EmergencyWithdraw(address indexed staker, uint256 amount);

    modifier updateReward(address account) {
        rewardPerTokenStored = rewardPerToken();
        lastUpdateTime = block.timestamp;
        
        if (account != address(0)) {
            stakers[account].rewardsEarned = earned(account);
            stakers[account].lastRewardTime = block.timestamp;
        }
        _;
    }

    constructor(address _stakingToken, address _rewardToken, uint256 _rewardRate) Ownable(msg.sender) {
        stakingToken = IERC20(_stakingToken);
        rewardToken = IERC20(_rewardToken);
        rewardRate = _rewardRate;
        lastUpdateTime = block.timestamp;
    }

    function rewardPerToken() public view returns (uint256) {
        if (totalStaked == 0) {
            return rewardPerTokenStored;
        }
        return rewardPerTokenStored + 
               ((block.timestamp - lastUpdateTime) * rewardRate * REWARD_PRECISION) / totalStaked;
    }

    function earned(address account) public view returns (uint256) {
        uint256 currentBalance = stakers[account].stakedAmount;
        uint256 lastTime = stakers[account].lastRewardTime;
        
        if (currentBalance == 0) {
            return stakers[account].rewardsEarned;
        }
        
        uint256 timeElapsed = block.timestamp - lastTime;
        uint256 pendingRewards = (timeElapsed * rewardRate * currentBalance) / REWARD_PRECISION;
        
        return stakers[account].rewardsEarned + pendingRewards;
    }

    function stake(uint256 amount) external nonReentrant updateReward(msg.sender) {
        require(amount > 0, "Amount must be greater than 0");
        
        stakingToken.safeTransferFrom(msg.sender, address(this), amount);
        
        if (stakers[msg.sender].stakedAmount == 0) {
            stakers[msg.sender].stakingStartTime = block.timestamp;
            stakerList.push(msg.sender);
        }
        
        stakers[msg.sender].stakedAmount += amount;
        totalStaked += amount;
        
        emit Staked(msg.sender, amount);
    }

    function unstake(uint256 amount) external nonReentrant updateReward(msg.sender) {
        require(amount > 0, "Amount must be greater than 0");
        require(stakers[msg.sender].stakedAmount >= amount, "Insufficient staked amount");
        
        stakers[msg.sender].stakedAmount -= amount;
        totalStaked -= amount;
        
        // Transfer rewards first
        uint256 rewards = stakers[msg.sender].rewardsEarned;
        if (rewards > 0) {
            stakers[msg.sender].rewardsEarned = 0;
            rewardToken.safeTransfer(msg.sender, rewards);
            emit RewardsClaimed(msg.sender, rewards);
        }
        
        // Transfer staked tokens
        stakingToken.safeTransfer(msg.sender, amount);
        
        emit Unstaked(msg.sender, amount);
    }

    function claimRewards() external nonReentrant updateReward(msg.sender) {
        uint256 rewards = stakers[msg.sender].rewardsEarned;
        require(rewards > 0, "No rewards to claim");
        
        stakers[msg.sender].rewardsEarned = 0;
        rewardToken.safeTransfer(msg.sender, rewards);
        
        emit RewardsClaimed(msg.sender, rewards);
    }

    function depositRewards(uint256 amount) external onlyOwner {
        rewardToken.safeTransferFrom(msg.sender, address(this), amount);
        emit RewardsDeposited(msg.sender, amount);
    }

    function setRewardRate(uint256 newRate) external onlyOwner {
        rewardRate = newRate;
        emit RewardRateUpdated(newRate);
    }

    function getStakerInfo(address staker) external view returns (
        uint256 stakedAmount,
        uint256 rewardsEarned,
        uint256 pendingRewards,
        uint256 stakingDuration
    ) {
        Staker memory s = stakers[staker];
        return (
            s.stakedAmount,
            s.rewardsEarned,
            earned(staker),
            s.stakingStartTime > 0 ? block.timestamp - s.stakingStartTime : 0
        );
    }

    function calculateAPY() external view returns (uint256) {
        if (totalStaked == 0 || rewardRate == 0) {
            return 0;
        }
        
        // Annual rewards = rewardRate * totalStaked * seconds_in_year / precision
        uint256 secondsInYear = 365 days;
        uint256 annualRewards = (rewardRate * totalStaked * secondsInYear) / REWARD_PRECISION;
        
        // APY = (annualRewards / totalStaked) * 100
        uint256 apy = (annualRewards * 100) / totalStaked;
        
        return apy;
    }

    function getTotalStaked() external view returns (uint256) {
        return totalStaked;
    }

    function getStakerCount() external view returns (uint256) {
        return stakerList.length;
    }

    function emergencyWithdraw() external onlyOwner {
        uint256 balance = stakingToken.balanceOf(address(this));
        if (balance > 0) {
            stakingToken.safeTransfer(owner(), balance);
        }
    }

    function emergencyWithdrawRewardToken() external onlyOwner {
        uint256 balance = rewardToken.balanceOf(address(this));
        if (balance > 0) {
            rewardToken.safeTransfer(owner(), balance);
        }
    }
}
