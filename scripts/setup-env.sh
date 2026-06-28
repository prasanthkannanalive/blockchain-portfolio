#!/bin/bash

# Environment Setup Script
# Creates .env files from templates

echo "🔧 Setting up environment files..."

# Voting dApp
if [ ! -f "projects/voting-dapp/contracts/.env" ]; then
    cp projects/voting-dapp/contracts/.env.example projects/voting-dapp/contracts/.env
    echo "✅ Created: projects/voting-dapp/contracts/.env"
    echo "   Please edit this file with your Infura Project ID and Private Key"
else
    echo "⏭️  Already exists: projects/voting-dapp/contracts/.env"
fi

# NFT Marketplace
if [ ! -f "projects/nft-marketplace/contracts/.env" ]; then
    cp projects/nft-marketplace/contracts/.env.example projects/nft-marketplace/contracts/.env
    echo "✅ Created: projects/nft-marketplace/contracts/.env"
    echo "   Please edit this file with your Infura Project ID and Private Key"
else
    echo "⏭️  Already exists: projects/nft-marketplace/contracts/.env"
fi

# DeFi Protocol
if [ ! -f "projects/defi-protocol/contracts/.env" ]; then
    cp projects/defi-protocol/contracts/.env.example projects/defi-protocol/contracts/.env
    echo "✅ Created: projects/defi-protocol/contracts/.env"
    echo "   Please edit this file with your Infura Project ID and Private Key"
else
    echo "⏭️  Already exists: projects/defi-protocol/contracts/.env"
fi

# Blockchain Explorer
if [ ! -f "projects/blockchain-explorer/.env" ]; then
    cp projects/blockchain-explorer/.env.example projects/blockchain-explorer/.env
    echo "✅ Created: projects/blockchain-explorer/.env"
    echo "   Please edit this file with your Infura Project ID"
else
    echo "⏭️  Already exists: projects/blockchain-explorer/.env"
fi

# Frontend .env files
if [ ! -f "projects/voting-dapp/frontend/.env" ]; then
    cp projects/voting-dapp/frontend/.env.example projects/voting-dapp/frontend/.env
    echo "✅ Created: projects/voting-dapp/frontend/.env"
    echo "   Please edit this file after deployment with contract address"
else
    echo "⏭️  Already exists: projects/voting-dapp/frontend/.env"
fi

if [ ! -f "projects/nft-marketplace/frontend/.env" ]; then
    cp projects/nft-marketplace/frontend/.env.example projects/nft-marketplace/frontend/.env
    echo "✅ Created: projects/nft-marketplace/frontend/.env"
    echo "   Please edit this file after deployment with contract addresses"
else
    echo "⏭️  Already exists: projects/nft-marketplace/frontend/.env"
fi

if [ ! -f "projects/defi-protocol/frontend/.env" ]; then
    cp projects/defi-protocol/frontend/.env.example projects/defi-protocol/frontend/.env
    echo "✅ Created: projects/defi-protocol/frontend/.env"
    echo "   Please edit this file after deployment with contract addresses"
else
    echo "⏭️  Already exists: projects/defi-protocol/frontend/.env"
fi

echo ""
echo "📝 Environment files created!"
echo ""
echo "IMPORTANT: Edit the following files with your credentials:"
echo "  - projects/voting-dapp/contracts/.env"
echo "  - projects/nft-marketplace/contracts/.env"
echo "  - projects/defi-protocol/contracts/.env"
echo "  - projects/blockchain-explorer/.env"
echo ""
echo "After deployment, update these files with contract addresses:"
echo "  - projects/voting-dapp/frontend/.env"
echo "  - projects/nft-marketplace/frontend/.env"
echo "  - projects/defi-protocol/frontend/.env"
