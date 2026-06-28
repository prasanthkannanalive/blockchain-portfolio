# Blockchain Portfolio - Deployment Guide

This guide will help you deploy all 4 blockchain projects to testnets and set up the frontends.

## Prerequisites

- Node.js >= 16.0.0
- npm or yarn
- MetaMask wallet extension
- Infura account (for RPC endpoints)
- Etherscan API key (for contract verification)

## Setup

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install all project dependencies
npm run install:all
```

### 2. Configure Environment Variables

Each project needs its own `.env` file. Copy the example files and fill in your values:

#### Voting dApp
```bash
cd projects/voting-dapp/contracts
cp .env.example .env
```

Edit `.env`:
```
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID
PRIVATE_KEY=your_private_key_here
ETHERSCAN_API_KEY=your_etherscan_api_key_here
```

#### NFT Marketplace
```bash
cd projects/nft-marketplace/contracts
cp .env.example .env
```

Edit `.env`:
```
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID
PRIVATE_KEY=your_private_key_here
ETHERSCAN_API_KEY=your_etherscan_api_key_here
```

#### DeFi Protocol
```bash
cd projects/defi-protocol/contracts
cp .env.example .env
```

Edit `.env`:
```
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID
PRIVATE_KEY=your_private_key_here
ETHERSCAN_API_KEY=your_etherscan_api_key_here
```

#### Blockchain Explorer
```bash
cd projects/blockchain-explorer
cp .env.example .env
```

Edit `.env`:
```
REACT_APP_INFURA_PROJECT_ID=your_infura_project_id_here
REACT_APP_ETHERSCAN_API_KEY=your_etherscan_api_key_here
```

## Deployment Steps

### Project 1: Voting System dApp

#### Deploy Smart Contracts
```bash
cd projects/voting-dapp/contracts
npm install
npx hardhat compile
npx hardhat run scripts/deploy.js --network sepolia
```

Copy the deployed contract address from the output.

#### Setup Frontend
```bash
cd ../frontend
npm install
cp .env.example .env
```

Edit `.env`:
```
REACT_APP_CONTRACT_ADDRESS=your_deployed_contract_address_here
```

#### Run Frontend
```bash
npm start
```

### Project 2: NFT Marketplace

#### Deploy Smart Contracts
```bash
cd projects/nft-marketplace/contracts
npm install
npx hardhat compile
npx hardhat run scripts/deploy.js --network sepolia
```

Copy both deployed contract addresses (NFT and Marketplace) from the output.

#### Setup Frontend
```bash
cd ../frontend
npm install
cp .env.example .env
```

Edit `.env`:
```
REACT_APP_NFT_CONTRACT_ADDRESS=your_nft_contract_address_here
REACT_APP_MARKETPLACE_CONTRACT_ADDRESS=your_marketplace_contract_address_here
```

#### Run Frontend
```bash
npm start
```

### Project 3: DeFi Staking Protocol

#### Deploy Smart Contracts
```bash
cd projects/defi-protocol/contracts
npm install
npx hardhat compile
npx hardhat run scripts/deploy.js --network sepolia
```

Copy all three deployed contract addresses from the output.

#### Setup Frontend
```bash
cd ../frontend
npm install
cp .env.example .env
```

Edit `.env`:
```
REACT_APP_STAKING_TOKEN_ADDRESS=your_staking_token_address_here
REACT_APP_REWARD_TOKEN_ADDRESS=your_reward_token_address_here
REACT_APP_STAKING_POOL_ADDRESS=your_staking_pool_address_here
```

#### Run Frontend
```bash
npm start
```

### Project 4: Blockchain Explorer

#### Setup Frontend
```bash
cd projects/blockchain-explorer
npm install
cp .env.example .env
```

Edit `.env`:
```
REACT_APP_INFURA_PROJECT_ID=your_infura_project_id_here
REACT_APP_ETHERSCAN_API_KEY=your_etherscan_api_key_here
```

#### Run Frontend
```bash
npm start
```

## Testing

### Run Smart Contract Tests

Each project has comprehensive test suites:

```bash
# Voting dApp
cd projects/voting-dapp/contracts
npx hardhat test

# NFT Marketplace
cd projects/nft-marketplace/contracts
npx hardhat test

# DeFi Protocol
cd projects/defi-protocol/contracts
npx hardhat test
```

## Getting Testnet ETH

You'll need Sepolia ETH to deploy contracts and interact with dApps:

1. Get Sepolia ETH from [faucets](https://sepoliafaucet.com/)
2. Or use [Alchemy Sepolia Faucet](https://sepoliafaucet.com/)

## Contract Verification

Contracts are automatically verified on Etherscan if you provide an API key. Manual verification:

```bash
npx hardhat verify --network sepolia CONTRACT_ADDRESS CONSTRUCTOR_ARGS
```

## Frontend Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy each frontend
cd projects/voting-dapp/frontend
vercel

cd ../../nft-marketplace/frontend
vercel

cd ../../defi-protocol/frontend
vercel

cd ../../blockchain-explorer
vercel
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build and deploy
cd projects/voting-dapp/frontend
npm run build
netlify deploy --prod

# Repeat for other projects
```

## Security Best Practices

1. **Never commit private keys** - Use environment variables
2. **Use separate wallets** - Don't use your main wallet for testing
3. **Verify contracts** - Always verify on Etherscan
4. **Test thoroughly** - Run all tests before deployment
5. **Keep dependencies updated** - Regularly update packages

## Troubleshooting

### Common Issues

**"Insufficient funds" error**
- Ensure you have enough Sepolia ETH
- Check gas prices are reasonable

**"Network not supported" error**
- Ensure MetaMask is on Sepolia testnet
- Add Sepolia network to MetaMask if needed

**"Contract verification failed"**
- Check your Etherscan API key is correct
- Ensure constructor arguments match deployment

**"Module not found" errors**
- Run `npm install` in each project directory
- Clear node_modules and reinstall if needed

## Next Steps

1. Deploy all contracts to Sepolia testnet
2. Update frontend `.env` files with deployed addresses
3. Test each dApp thoroughly
4. Deploy frontends to Vercel/Netlify
5. Update READMEs with deployment links
6. Add screenshots to documentation
7. Push to GitHub repositories

## Resources

- [Hardhat Documentation](https://hardhat.org/docs)
- [Ethers.js Documentation](https://docs.ethers.org/)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/)
- [Sepolia Faucet](https://sepoliafaucet.com/)
- [Etherscan API](https://docs.etherscan.io/)
