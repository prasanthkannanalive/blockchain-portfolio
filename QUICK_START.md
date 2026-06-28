# Quick Start Guide

Get your blockchain portfolio up and running in minutes.

## 1. Prerequisites Check

```bash
node --version  # Should be >= 16.0.0
npm --version
```

## 2. Install All Dependencies

```bash
# From root directory
npm install
npm run install:all
```

## 3. Get Testnet ETH

1. Create a MetaMask wallet
2. Switch to Sepolia testnet
3. Get Sepolia ETH from [faucet](https://sepoliafaucet.com/)

## 4. Configure Environment

Get your Infura Project ID from [infura.io](https://infura.io/):

```bash
# For each project's contracts folder
cd projects/voting-dapp/contracts
cp .env.example .env
# Edit .env with your Infura Project ID and Private Key
```

## 5. Deploy Contracts (One by One)

### Voting dApp
```bash
cd projects/voting-dapp/contracts
npx hardhat compile
npx hardhat run scripts/deploy.js --network sepolia
# Copy the contract address
```

### NFT Marketplace
```bash
cd projects/nft-marketplace/contracts
npx hardhat compile
npx hardhat run scripts/deploy.js --network sepolia
# Copy both contract addresses
```

### DeFi Protocol
```bash
cd projects/defi-protocol/contracts
npx hardhat compile
npx hardhat run scripts/deploy.js --network sepolia
# Copy all three contract addresses
```

## 6. Setup Frontends

For each project, update the frontend `.env` with deployed contract addresses:

### Voting dApp
```bash
cd projects/voting-dapp/frontend
cp .env.example .env
# Edit with your contract address
npm start
```

### NFT Marketplace
```bash
cd projects/nft-marketplace/frontend
cp .env.example .env
# Edit with both contract addresses
npm start
```

### DeFi Protocol
```bash
cd projects/defi-protocol/frontend
cp .env.example .env
# Edit with all three contract addresses
npm start
```

### Blockchain Explorer
```bash
cd projects/blockchain-explorer
cp .env.example .env
# Edit with your Infura Project ID
npm start
```

## 7. Test Your dApps

1. Open each frontend in your browser
2. Connect MetaMask wallet
3. Interact with the smart contracts
4. Verify transactions on Etherscan

## Common Commands

```bash
# Run tests
cd projects/[project]/contracts
npx hardhat test

# Compile contracts
npx hardhat compile

# Clean build artifacts
npx hardhat clean

# Verify contract on Etherscan
npx hardhat verify --network sepolia CONTRACT_ADDRESS
```

## Need Help?

- Check the full [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
- Review individual project READMEs
- Check Hardhat documentation for common issues
