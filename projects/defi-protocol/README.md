# DeFi Staking Protocol

A decentralized staking protocol built with ERC-20 tokens and reward distribution mechanism.

## Features

- Stake ERC-20 tokens to earn rewards
- Unstake tokens with accrued rewards
- Reward distribution based on staking duration
- Real-time APY calculation
- Stake pool management
- Emergency withdraw functionality

## Tech Stack

- **Smart Contracts**: Solidity 0.8.19
- **Standards**: ERC-20
- **Development Framework**: Hardhat
- **Frontend**: React 18
- **Web3 Library**: ethers.js v6
- **Network**: Sepolia Testnet

## Prerequisites

- Node.js >= 16.0.0
- npm or yarn
- MetaMask wallet extension

## Installation

### Smart Contracts

```bash
cd contracts
npm install
```

### Frontend

```bash
cd frontend
npm install
```

## Usage

### Deploy Smart Contracts

```bash
cd contracts
npx hardhat compile
npx hardhat run scripts/deploy.js --network sepolia
```

Copy the deployed contract addresses and update them in `frontend/src/config.js`.

### Run Frontend

```bash
cd frontend
npm start
```

The application will be available at `http://localhost:3000`.

## Smart Contract Functions

### StakingToken (ERC-20)

- `mint(address to, uint256 amount)`: Mints new tokens (owner only)
- `transfer(address to, uint256 amount)`: Transfers tokens
- `approve(address spender, uint256 amount)`: Approves spending
- `balanceOf(address account)`: Returns token balance

### StakingPool

- `stake(uint256 amount)`: Stakes tokens to earn rewards
- `unstake(uint256 amount)`: Unstakes tokens and claims rewards
- `claimRewards()`: Claims accrued rewards without unstaking
- `getStakerInfo(address staker)`: Returns staker information
- `calculateAPY()`: Returns current APY
- `depositRewards(uint256 amount)`: Deposits rewards to the pool (owner only)

## Testing

```bash
cd contracts
npx hardhat test
```

## Deployment

- **Token Contract Address**: [Update after deployment]
- **Staking Pool Contract Address**: [Update after deployment]
- **Network**: Sepolia Testnet
- **Explorer**: [Etherscan Link]

## License

MIT
