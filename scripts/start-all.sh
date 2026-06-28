#!/bin/bash

# Frontend Starter Script
# Starts all frontend applications in background

echo "🚀 Starting All Frontends"
echo "========================="

# Check if .env files exist with contract addresses
check_frontend_env() {
    if [ ! -f "projects/voting-dapp/frontend/.env" ] || ! grep -q "CONTRACT_ADDRESS=" projects/voting-dapp/frontend/.env || grep -q "your_" projects/voting-dapp/frontend/.env; then
        echo "⚠️  Warning: Voting dApp frontend .env not configured"
        echo "   Please update projects/voting-dapp/frontend/.env with deployed contract address"
    fi
    
    if [ ! -f "projects/nft-marketplace/frontend/.env" ] || ! grep -q "NFT_CONTRACT_ADDRESS=" projects/nft-marketplace/frontend/.env || grep -q "your_" projects/nft-marketplace/frontend/.env; then
        echo "⚠️  Warning: NFT Marketplace frontend .env not configured"
        echo "   Please update projects/nft-marketplace/frontend/.env with deployed contract addresses"
    fi
    
    if [ ! -f "projects/defi-protocol/frontend/.env" ] || ! grep -q "STAKING_TOKEN_ADDRESS=" projects/defi-protocol/frontend/.env || grep -q "your_" projects/defi-protocol/frontend/.env; then
        echo "⚠️  Warning: DeFi Protocol frontend .env not configured"
        echo "   Please update projects/defi-protocol/frontend/.env with deployed contract addresses"
    fi
    
    if [ ! -f "projects/blockchain-explorer/.env" ] || ! grep -q "INFURA_PROJECT_ID=" projects/blockchain-explorer/.env || grep -q "your_" projects/blockchain-explorer/.env; then
        echo "⚠️  Warning: Blockchain Explorer .env not configured"
        echo "   Please update projects/blockchain-explorer/.env with your Infura Project ID"
    fi
}

check_frontend_env

echo ""
echo "Starting frontends in background..."
echo "Voting dApp: http://localhost:3000"
echo "NFT Marketplace: http://localhost:3001"
echo "DeFi Protocol: http://localhost:3002"
echo "Blockchain Explorer: http://localhost:3003"
echo ""
echo "Press Ctrl+C to stop all frontends"
echo ""

# Start Voting dApp
cd projects/voting-dapp/frontend
PORT=3000 npm start &
VOTING_PID=$!
cd ../../..

# Start NFT Marketplace
cd projects/nft-marketplace/frontend
PORT=3001 npm start &
NFT_PID=$!
cd ../../..

# Start DeFi Protocol
cd projects/defi-protocol/frontend
PORT=3002 npm start &
DEFI_PID=$!
cd ../../..

# Start Blockchain Explorer
cd projects/blockchain-explorer
PORT=3003 npm start &
EXPLORER_PID=$!
cd ../..

# Wait for all processes
wait $VOTING_PID $NFT_PID $DEFI_PID $EXPLORER_PID
