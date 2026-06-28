export const STAKING_TOKEN_ADDRESS = process.env.REACT_APP_STAKING_TOKEN_ADDRESS || "";
export const REWARD_TOKEN_ADDRESS = process.env.REACT_APP_REWARD_TOKEN_ADDRESS || "";
export const STAKING_POOL_ADDRESS = process.env.REACT_APP_STAKING_POOL_ADDRESS || "";

export const ERC20_ABI = [
  "function mint(address to, uint256 amount)",
  "function burn(uint256 amount)",
  "function transfer(address to, uint256 amount) returns (bool)",
  "function approve(address spender, uint256 amount) returns (bool)",
  "function balanceOf(address account) view returns (uint256)",
  "function allowance(address owner, address spender) view returns (uint256)",
  "function decimals() view returns (uint8)",
  "function symbol() view returns (string)",
  "event Transfer(address indexed from, address indexed to, uint256 value)",
  "event Approval(address indexed owner, address indexed spender, uint256 value)"
];

export const STAKING_POOL_ABI = [
  "function stake(uint256 amount)",
  "function unstake(uint256 amount)",
  "function claimRewards()",
  "function depositRewards(uint256 amount)",
  "function setRewardRate(uint256 newRate)",
  "function getStakerInfo(address staker) view returns (uint256 stakedAmount, uint256 rewardsEarned, uint256 pendingRewards, uint256 stakingDuration)",
  "function calculateAPY() view returns (uint256)",
  "function getTotalStaked() view returns (uint256)",
  "function getStakerCount() view returns (uint256)",
  "function rewardRate() view returns (uint256)",
  "function rewardPerTokenStored() view returns (uint256)",
  "event Staked(address indexed staker, uint256 amount)",
  "event Unstaked(address indexed staker, uint256 amount)",
  "event RewardsClaimed(address indexed staker, uint256 amount)",
  "event RewardsDeposited(address indexed depositor, uint256 amount)",
  "event RewardRateUpdated(uint256 newRate)"
];

export const SEPOLIA_CHAIN_ID = "0xaa36a7";
