# NFT Marketplace

A decentralized NFT marketplace built with ERC-721 smart contracts and React frontend.

## Features

- Mint new NFTs with custom metadata
- List NFTs for sale
- Buy NFTs from the marketplace
- View all listed NFTs
- Track ownership and transaction history
- Royalty support for creators

## Tech Stack

- **Smart Contracts**: Solidity 0.8.19
- **Standards**: ERC-721, ERC-2981 (Royalties)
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

### NFT Contract (MyNFT)

- `mintNFT(address to, string memory tokenURI)`: Mints a new NFT
- `tokenURI(uint256 tokenId)`: Returns the metadata URI for a token
- `ownerOf(uint256 tokenId)`: Returns the owner of a token

### Marketplace Contract (NFTMarketplace)

- `listNFT(uint256 tokenId, uint256 price)`: Lists an NFT for sale
- `buyNFT(uint256 tokenId)`: Purchases a listed NFT
- `cancelListing(uint256 tokenId)`: Cancels an active listing
- `getListing(uint256 tokenId)`: Returns listing details
- `getAllListings()`: Returns all active listings

## Testing

```bash
cd contracts
npx hardhat test
```

## Deployment

- **NFT Contract Address**: [Update after deployment]
- **Marketplace Contract Address**: [Update after deployment]
- **Network**: Sepolia Testnet
- **Explorer**: [Etherscan Link]

## License

MIT
