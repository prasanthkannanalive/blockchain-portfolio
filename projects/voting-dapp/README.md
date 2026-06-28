# Voting System dApp

A decentralized voting system built with Solidity smart contracts and React frontend.

## Features

- Create voting proposals
- Cast votes on proposals
- View voting results in real-time
- Owner-controlled proposal management
- Secure and transparent voting on blockchain

## Tech Stack

- **Smart Contracts**: Solidity 0.8.19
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

Copy the deployed contract address and update it in `frontend/src/config.js`.

### Run Frontend

```bash
cd frontend
/npm start
```

The application will be available at `http://localhost:3000`.

## Smart Contract Functions

### createProposal(string memory description)
- Creates a new voting proposal
- Only callable by contract owner
- Emits ProposalCreated event

### vote(uint256 proposalId, bool support)
- Casts a vote on a proposal
- Each address can vote only once per proposal
- Emits Voted event

### getProposal(uint256 proposalId)
- Returns proposal details including vote counts

### getAllProposals()
- Returns all proposals

## Testing

```bash
cd contracts
npx hardhat test
```

## Deployment

- **Contract Address**: [Update after deployment]
- **Network**: Sepolia Testnet
- **Explorer**: [Etherscan Link]

## License

MIT
