# Blockchain Portfolio

A comprehensive collection of blockchain projects demonstrating expertise in Solidity, smart contracts, and Web3 development. This portfolio showcases 4 production-ready decentralized applications (dApps) covering voting systems, NFT marketplaces, DeFi protocols, and blockchain explorers.

## 🚀 Projects Overview

### 1. Voting System dApp
A decentralized voting system with secure, transparent voting on the blockchain.

**Features:**
- Create and manage voting proposals
- Cast votes with authorization system
- Real-time vote counting
- Owner-controlled proposal management
- Anti-double-voting protection

**Tech Stack:** Solidity 0.8.19, Hardhat, React 18, ethers.js v6

**Smart Contracts:**
- `Voting.sol` - Main voting contract with authorization and proposal management

**Location:** `projects/voting-dapp/`

---

### 2. NFT Marketplace
A full-featured NFT marketplace for minting, listing, and trading NFTs.

**Features:**
- Mint ERC-721 NFTs with custom metadata
- List NFTs for sale with custom pricing
- Buy NFTs securely with escrow
- Marketplace fee system
- Royalty support structure

**Tech Stack:** Solidity 0.8.19, Hardhat, React 18, ethers.js v6, OpenZeppelin

**Smart Contracts:**
- `MyNFT.sol` - ERC-721 token implementation
- `NFTMarketplace.sol` - Marketplace with listing and trading logic

**Location:** `projects/nft-marketplace/`

---

### 3. DeFi Staking Protocol
A decentralized staking protocol with reward distribution mechanism.

**Features:**
- Stake ERC-20 tokens to earn rewards
- Real-time APY calculation
- Reward distribution based on staking duration
- Claim rewards without unstaking
- Emergency withdraw functionality
- Owner-controlled reward rate

**Tech Stack:** Solidity 0.8.19, Hardhat, React 18, ethers.js v6, OpenZeppelin

**Smart Contracts:**
- `StakingToken.sol` - ERC-20 staking token
- `StakingPool.sol` - Staking pool with reward mechanics

**Location:** `projects/defi-protocol/`

---

### 4. Blockchain Explorer
A real-time blockchain explorer for Ethereum networks.

**Features:**
- View latest blocks with detailed information
- Search blocks by number or hash
- Search transactions by hash
- View address details and transaction history
- Real-time network statistics
- Network switching (Mainnet/Sepolia)

**Tech Stack:** React 18, ethers.js v6, Infura API

**Location:** `projects/blockchain-explorer/`

---

## 🛠 Tech Stack

### Smart Contracts
- **Language:** Solidity 0.8.19
- **Framework:** Hardhat
- **Libraries:** OpenZeppelin Contracts
- **Testing:** Hardhat Test, Chai
- **Networks:** Sepolia Testnet, Ethereum Mainnet

### Frontend
- **Framework:** React 18
- **Web3 Libraries:** ethers.js v6
- **Styling:** CSS3 with modern design patterns
- **Build Tools:** Create React App

### Development Tools
- **Package Manager:** npm
- **Version Control:** Git
- **IDE:** VS Code (recommended)
- **RPC Provider:** Infura
- **Block Explorer:** Etherscan

---

## 📦 Installation

### Prerequisites
- Node.js >= 16.0.0
- npm or yarn
- MetaMask wallet extension
- Infura account (for RPC endpoints)
- Sepolia ETH (for testing)

### Quick Start

```bash
# Clone the repository
git clone <your-repo-url>
cd blockchain-portfolio

# Setup environment files
./scripts/setup-env.sh

# Edit the created .env files with your Infura Project ID and Private Key
# Then deploy all contracts
./scripts/deploy-all.sh

# Update deployment addresses in deployment-addresses.txt
# Then update frontends
./scripts/update-frontends.sh

# Start all frontends
./scripts/start-all.sh
```

For detailed deployment instructions, see [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

For a quick start guide, see [QUICK_START.md](./QUICK_START.md)

For a complete setup checklist, see [SETUP_CHECKLIST.md](./SETUP_CHECKLIST.md)

---

## 🧪 Testing

Each project includes comprehensive test suites:

```bash
# Run all tests at once
./scripts/test-all.sh

# Or test individually
cd projects/voting-dapp/contracts
npx hardhat test

cd projects/nft-marketplace/contracts
npx hardhat test

cd projects/defi-protocol/contracts
npx hardhat test
```

---

## 📖 Documentation

- **[DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)** - Comprehensive deployment instructions
- **[QUICK_START.md](./QUICK_START.md)** - Quick setup guide
- **[SETUP_CHECKLIST.md](./SETUP_CHECKLIST.md)** - Complete setup checklist
- **[GITHUB_SETUP_GUIDE.md](./GITHUB_SETUP_GUIDE.md)** - GitHub repository setup
- **[CONTRIBUTING.md](./CONTRIBUTING.md)** - Contribution guidelines
- Individual project READMEs in each project folder

---

## 🔗 Deployment Links

*Update these links after deploying to testnets*

- **Voting System:** [Coming Soon]
- **NFT Marketplace:** [Coming Soon]
- **DeFi Protocol:** [Coming Soon]
- **Blockchain Explorer:** [Coming Soon]

---

## 🏗 Project Structure

```
blockchain-portfolio/
├── projects/
│   ├── voting-dapp/          # Decentralized voting system
│   │   ├── contracts/       # Solidity smart contracts
│   │   ├── frontend/        # React frontend
│   │   └── README.md
│   ├── nft-marketplace/     # NFT marketplace
│   │   ├── contracts/
│   │   ├── frontend/
│   │   └── README.md
│   ├── defi-protocol/       # DeFi staking protocol
│   │   ├── contracts/
│   │   ├── frontend/
│   │   └── README.md
│   └── blockchain-explorer/ # Blockchain explorer
│       ├── public/
│       ├── src/
│       └── README.md
├── README.md                # This file
├── DEPLOYMENT_GUIDE.md      # Deployment instructions
├── QUICK_START.md           # Quick start guide
├── CONTRIBUTING.md          # Contribution guidelines
├── LICENSE                  # MIT License
└── package.json
```

---

## 🔐 Security Best Practices

- Never commit private keys or sensitive data
- Use environment variables for configuration
- Verify all contracts on Etherscan
- Test thoroughly on testnets before mainnet
- Follow OpenZeppelin security guidelines
- Keep dependencies updated

---

## 🎯 Learning Objectives

This portfolio demonstrates proficiency in:

- **Smart Contract Development:** Solidity, security patterns, gas optimization
- **DeFi Protocols:** Staking, reward mechanisms, token economics
- **NFT Standards:** ERC-721, metadata, marketplace logic
- **Web3 Integration:** ethers.js, wallet connection, transaction handling
- **Testing:** Comprehensive smart contract testing
- **Frontend Development:** React, modern UI/UX, responsive design
- **Blockchain Tools:** Hardhat, Etherscan, Infura

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

---

## 🤝 Contributing

This is a portfolio project for demonstration purposes. For contribution guidelines, see [CONTRIBUTING.md](./CONTRIBUTING.md).

---

## 📧 Contact

For questions or collaboration opportunities, please reach out via:
- GitHub Issues
- LinkedIn: [Your Profile]
- Twitter: [Your Handle]

---

## 🙏 Acknowledgments

- OpenZeppelin for secure smart contract libraries
- Hardhat team for excellent development framework
- Ethereum community for documentation and resources
- Infura for reliable RPC services

---

**Built with ❤️ for the blockchain ecosystem**
