export const INFURA_PROJECT_ID = process.env.REACT_APP_INFURA_PROJECT_ID || "";
export const ETHERSCAN_API_KEY = process.env.REACT_APP_ETHERSCAN_API_KEY || "";

export const NETWORKS = {
  MAINNET: {
    name: 'Ethereum Mainnet',
    chainId: 1,
    rpcUrl: `https://mainnet.infura.io/v3/${INFURA_PROJECT_ID}`,
    explorerUrl: 'https://etherscan.io'
  },
  SEPOLIA: {
    name: 'Sepolia Testnet',
    chainId: 11155111,
    rpcUrl: `https://sepolia.infura.io/v3/${INFURA_PROJECT_ID}`,
    explorerUrl: 'https://sepolia.etherscan.io'
  }
};

export const DEFAULT_NETWORK = 'SEPOLIA';
