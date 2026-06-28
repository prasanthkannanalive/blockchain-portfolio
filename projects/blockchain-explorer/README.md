# Blockchain Explorer

A blockchain explorer tool built with React and Ethers.js for exploring Ethereum blockchain data.

## Features

- View latest blocks with detailed information
- Search for blocks by number or hash
- Search for transactions by hash
- View address details and transaction history
- Real-time block updates
- Network statistics
- Transaction decoding and visualization

## Tech Stack

- **Frontend**: React 18
- **Web3 Library**: ethers.js v6
- **Network**: Ethereum Mainnet & Sepolia Testnet
- **Styling**: CSS3 with modern design

## Prerequisites

- Node.js >= 16.0.0
- npm or yarn

## Installation

```bash
npm install
```

## Usage

### Run Application

```bash
npm start
```

The application will be available at `http://localhost:3000`.

### Configuration

Create a `.env` file in the root directory:

```bash
REACT_APP_INFURA_PROJECT_ID=your_infura_project_id_here
REACT_APP_ETHERSCAN_API_KEY=your_etherscan_api_key_here
```

## Features

### Block Explorer
- View latest blocks
- Search blocks by number or hash
- Block details including:
  - Block number
  - Timestamp
  - Transaction count
  - Gas used
  - Miner address
  - Block hash

### Transaction Explorer
- Search transactions by hash
- Transaction details including:
  - From/To addresses
  - Value transferred
  - Gas used and price
  - Input data
  - Status

### Address Explorer
- Search addresses
- View address balance
- Transaction history
- ETH balance in USD

### Network Stats
- Current block number
- Network gas price
- Latest block time

## API Usage

This explorer uses:
- Infura API for blockchain data
- Etherscan API for additional information
- Ethers.js for blockchain interaction

## License

MIT
