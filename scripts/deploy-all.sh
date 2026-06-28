#!/bin/bash

# Blockchain Portfolio - Automated Deployment Script
# This script deploys all smart contracts to Sepolia testnet

set -e  # Exit on error

echo "🚀 Starting Blockchain Portfolio Deployment"
echo "============================================"

# Check if .env files exist
check_env_files() {
    echo "📋 Checking environment files..."
    
    if [ ! -f "projects/voting-dapp/contracts/.env" ]; then
        echo "❌ Missing: projects/voting-dapp/contracts/.env"
        echo "Please copy .env.example to .env and fill in your credentials"
        exit 1
    fi
    
    if [ ! -f "projects/nft-marketplace/contracts/.env" ]; then
        echo "❌ Missing: projects/nft-marketplace/contracts/.env"
        echo "Please copy .env.example to .env and fill in your credentials"
        exit 1
    fi
    
    if [ ! -f "projects/defi-protocol/contracts/.env" ]; then
        echo "❌ Missing: projects/defi-protocol/contracts/.env"
        echo "Please copy .env.example to .env and fill in your credentials"
        exit 1
    fi
    
    echo "✅ All environment files found"
}

# Install dependencies
install_dependencies() {
    echo "📦 Installing dependencies..."
    
    echo "Installing root dependencies..."
    npm install
    
    echo "Installing voting-dapp dependencies..."
    cd projects/voting-dapp/contracts
    npm install
    cd ../frontend
    npm install
    cd ../../..
    
    echo "Installing nft-marketplace dependencies..."
    cd projects/nft-marketplace/contracts
    npm install
    cd ../frontend
    npm install
    cd ../../..
    
    echo "Installing defi-protocol dependencies..."
    cd projects/defi-protocol/contracts
    npm install
    cd ../frontend
    npm install
    cd ../../..
    
    echo "Installing blockchain-explorer dependencies..."
    cd projects/blockchain-explorer
    npm install
    cd ../..
    
    echo "✅ All dependencies installed"
}

# Deploy Voting dApp
deploy_voting() {
    echo ""
    echo "🗳️  Deploying Voting System dApp..."
    cd projects/voting-dapp/contracts
    npx hardhat compile
    npx hardhat run scripts/deploy.js --network sepolia
    echo "✅ Voting System deployed"
    cd ../../..
}

# Deploy NFT Marketplace
deploy_nft_marketplace() {
    echo ""
    echo "🎨 Deploying NFT Marketplace..."
    cd projects/nft-marketplace/contracts
    npx hardhat compile
    npx hardhat run scripts/deploy.js --network sepolia
    echo "✅ NFT Marketplace deployed"
    cd ../../..
}

# Deploy DeFi Protocol
deploy_defi() {
    echo ""
    echo "💰 Deploying DeFi Staking Protocol..."
    cd projects/defi-protocol/contracts
    npx hardhat compile
    npx hardhat run scripts/deploy.js --network sepolia
    echo "✅ DeFi Protocol deployed"
    cd ../../..
}

# Run tests
run_tests() {
    echo ""
    echo "🧪 Running tests..."
    
    echo "Testing Voting System..."
    cd projects/voting-dapp/contracts
    npx hardhat test
    cd ../../..
    
    echo "Testing NFT Marketplace..."
    cd projects/nft-marketplace/contracts
    npx hardhat test
    cd ../../..
    
    echo "Testing DeFi Protocol..."
    cd projects/defi-protocol/contracts
    npx hardhat test
    cd ../../..
    
    echo "✅ All tests passed"
}

# Main execution
main() {
    check_env_files
    install_dependencies
    run_tests
    deploy_voting
    deploy_nft_marketplace
    deploy_defi
    
    echo ""
    echo "============================================"
    echo "🎉 Deployment Complete!"
    echo ""
    echo "Next Steps:"
    echo "1. Copy the deployed contract addresses from above"
    echo "2. Update frontend .env files with the addresses"
    echo "3. Run each frontend: cd projects/[project]/frontend && npm start"
    echo "4. Test each dApp with MetaMask"
    echo ""
    echo "See DEPLOYMENT_GUIDE.md for detailed instructions"
}

# Run main function
main
