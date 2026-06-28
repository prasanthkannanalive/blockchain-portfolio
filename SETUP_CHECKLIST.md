# Setup Checklist

Complete these steps to get your blockchain portfolio fully deployed and running.

## ✅ Phase 1: Initial Setup

- [ ] **Node.js installed** (>= 16.0.0)
  ```bash
  node --version
  ```

- [ ] **npm installed**
  ```bash
  npm --version
  ```

- [ ] **MetaMask installed** in browser
  - Download from [metamask.io](https://metamask.io)
  - Create or import wallet

- [ ] **Infura account created**
  - Sign up at [infura.io](https://infura.io)
  - Create a new project
  - Copy Project ID

- [ ] **Etherscan API key obtained**
  - Sign up at [etherscan.io](https://etherscan.io)
  - Get API key from account settings

## ✅ Phase 2: Environment Configuration

- [ ] **Run environment setup script**
  ```bash
  ./scripts/setup-env.sh
  ```

- [ ] **Edit contracts .env files** with your credentials:
  - `projects/voting-dapp/contracts/.env`
  - `projects/nft-marketplace/contracts/.env`
  - `projects/defi-protocol/contracts/.env`
  - `projects/blockchain-explorer/.env`

  Required values:
  ```
  SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID
  PRIVATE_KEY=your_wallet_private_key
  ETHERSCAN_API_KEY=your_etherscan_api_key
  ```

## ✅ Phase 3: Get Testnet ETH

- [ ] **Switch MetaMask to Sepolia testnet**
  - Network: Sepolia Testnet
  - Chain ID: 11155111
  - RPC URL: https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID

- [ ] **Get Sepolia ETH from faucet**
  - [Sepolia Faucet](https://sepoliafaucet.com/)
  - [Alchemy Sepolia Faucet](https://sepoliafaucet.com/)
  - Need at least 0.1 ETH for all deployments

## ✅ Phase 4: Install Dependencies

- [ ] **Install all dependencies**
  ```bash
  npm install
  npm run install:all
  ```

  Or use the automated script:
  ```bash
  ./scripts/deploy-all.sh  # This will install and deploy
  ```

## ✅ Phase 5: Deploy Smart Contracts

### Option A: Automated Deployment (Recommended)
```bash
./scripts/deploy-all.sh
```

### Option B: Manual Deployment

- [ ] **Deploy Voting System dApp**
  ```bash
  cd projects/voting-dapp/contracts
  npx hardhat compile
  npx hardhat run scripts/deploy.js --network sepolia
  ```
  Copy the contract address

- [ ] **Deploy NFT Marketplace**
  ```bash
  cd projects/nft-marketplace/contracts
  npx hardhat compile
  npx hardhat run scripts/deploy.js --network sepolia
  ```
  Copy both contract addresses (NFT and Marketplace)

- [ ] **Deploy DeFi Protocol**
  ```bash
  cd projects/defi-protocol/contracts
  npx hardhat compile
  npx hardhat run scripts/deploy.js --network sepolia
  ```
  Copy all three contract addresses

## ✅ Phase 6: Update Deployment Addresses

- [ ] **Edit `deployment-addresses.txt`** with your deployed addresses:
  ```
  VOTING_CONTRACT_ADDRESS=0xYourAddress
  NFT_CONTRACT_ADDRESS=0xYourAddress
  MARKETPLACE_CONTRACT_ADDRESS=0xYourAddress
  STAKING_TOKEN_ADDRESS=0xYourAddress
  REWARD_TOKEN_ADDRESS=0xYourAddress
  STAKING_POOL_ADDRESS=0xYourAddress
  ```

- [ ] **Run frontend update script**
  ```bash
  ./scripts/update-frontends.sh
  ```

  Or manually update each frontend `.env` file:
  - `projects/voting-dapp/frontend/.env`
  - `projects/nft-marketplace/frontend/.env`
  - `projects/defi-protocol/frontend/.env`

## ✅ Phase 7: Verify Deployment

- [ ] **Run verification script**
  ```bash
  ./scripts/verify-deployment.sh
  ```

- [ ] **Verify contracts on Etherscan**
  - Check each contract address on [Sepolia Etherscan](https://sepolia.etherscan.io)
  - Contracts should be automatically verified if API key is correct

## ✅ Phase 8: Test Smart Contracts

- [ ] **Run all tests**
  ```bash
  ./scripts/test-all.sh
  ```

  Or individually:
  ```bash
  cd projects/voting-dapp/contracts && npx hardhat test
  cd projects/nft-marketplace/contracts && npx hardhat test
  cd projects/defi-protocol/contracts && npx hardhat test
  ```

## ✅ Phase 9: Start Frontends

### Option A: Start All Frontends (Automated)
```bash
./scripts/start-all.sh
```

### Option B: Start Individually

- [ ] **Start Voting dApp**
  ```bash
  cd projects/voting-dapp/frontend
  npm start
  ```
  Opens at http://localhost:3000

- [ ] **Start NFT Marketplace**
  ```bash
  cd projects/nft-marketplace/frontend
  npm start
  ```
  Opens at http://localhost:3001

- [ ] **Start DeFi Protocol**
  ```bash
  cd projects/defi-protocol/frontend
  npm start
  ```
  Opens at http://localhost:3002

- [ ] **Start Blockchain Explorer**
  ```bash
  cd projects/blockchain-explorer
  npm start
  ```
  Opens at http://localhost:3003

## ✅ Phase 10: Test dApps

### Voting System dApp
- [ ] Connect MetaMask wallet
- [ ] Create a proposal (as owner)
- [ ] Authorize a voter
- [ ] Cast a vote
- [ ] View vote results
- [ ] End a proposal

### NFT Marketplace
- [ ] Connect MetaMask wallet
- [ ] Mint an NFT
- [ ] List NFT for sale
- [ ] Approve marketplace
- [ ] View marketplace listings
- [ ] Buy an NFT (with different account)

### DeFi Protocol
- [ ] Connect MetaMask wallet
- [ ] Get staking tokens (mint to yourself)
- [ ] Stake tokens
- [ ] View APY and rewards
- [ ] Claim rewards
- [ ] Unstake tokens

### Blockchain Explorer
- [ ] Select network (Sepolia)
- [ ] View latest blocks
- [ ] Search for a block
- [ ] Search for a transaction
- [ ] Search for an address
- [ ] View transaction details

## ✅ Phase 11: Deploy Frontends to Production

### Deploy to Vercel (Recommended)

- [ ] **Install Vercel CLI**
  ```bash
  npm i -g vercel
  ```

- [ ] **Deploy each frontend**
  ```bash
  cd projects/voting-dapp/frontend
  vercel
  
  cd ../../nft-marketplace/frontend
  vercel
  
  cd ../../defi-protocol/frontend
  vercel
  
  cd ../../blockchain-explorer
  vercel
  ```

- [ ] **Copy the deployment URLs** from Vercel output

### Deploy to Netlify

- [ ] **Install Netlify CLI**
  ```bash
  npm i -g netlify-cli
  ```

- [ ] **Build and deploy each frontend**
  ```bash
  cd projects/voting-dapp/frontend
  npm run build
  netlify deploy --prod
  
  # Repeat for other projects
  ```

## ✅ Phase 12: Update Documentation

- [ ] **Update main README.md** with deployment links
- [ ] **Add screenshots** to each project's README
- [ ] **Update deployment-addresses.txt** with final addresses
- [ ] **Add badges** to READMEs (optional)

## ✅ Phase 13: GitHub Setup

- [ ] **Create GitHub repository**
  - Go to github.com → New repository
  - Name: `blockchain-portfolio`
  - Make it public
  - Don't initialize with README

- [ ] **Push to GitHub**
  ```bash
  git remote add origin https://github.com/YOUR_USERNAME/blockchain-portfolio.git
  git branch -M main
  git push -u origin main
  ```

- [ ] **Configure repository**
  - Add topics: blockchain, web3, solidity, ethereum, defi, nft
  - Add repository description
  - Enable GitHub Issues (optional)

## ✅ Phase 14: Portfolio Promotion

- [ ] **Share on LinkedIn**
  - Post about your blockchain portfolio
  - Include deployment links
  - Tag relevant communities

- [ ] **Share on Twitter**
  - Tweet about your projects
  - Tag @ethereum, @solidity_lang
  - Use hashtags: #web3 #blockchain #solidity

- [ ] **Add to resume/CV**
  - Add blockchain portfolio section
  - List all 4 projects
  - Include tech stack and links

- [ ] **Update personal website** (if you have one)
  - Add projects section
  - Link to GitHub repository
  - Add live demo links

## 🎯 Troubleshooting

### Common Issues

**"Module not found" errors**
```bash
rm -rf node_modules package-lock.json
npm install
```

**"Insufficient funds" error**
- Get more Sepolia ETH from faucet
- Check gas prices

**"Network not supported" error**
- Ensure MetaMask is on Sepolia
- Add Sepolia network manually if needed

**"Contract verification failed"**
- Check Etherscan API key
- Ensure constructor arguments match

**Frontend won't connect**
- Check contract addresses in .env
- Ensure MetaMask is on correct network
- Check browser console for errors

## 📞 Need Help?

- Check [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
- Check [QUICK_START.md](./QUICK_START.md)
- Review individual project READMEs
- Check Hardhat documentation
- Search GitHub Issues

## ✨ Completion Checklist

Once you've completed all phases, your portfolio is ready to showcase!

- [ ] All contracts deployed to Sepolia
- [ ] All frontends working locally
- [ ] All frontends deployed to production
- [ ] Documentation updated with links
- [ ] Repository pushed to GitHub
- [ ] Portfolio promoted on social media
- [ ] Added to resume/CV

**Congratulations! 🎉 You now have a complete blockchain portfolio!**
