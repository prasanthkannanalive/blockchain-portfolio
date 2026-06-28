#!/bin/bash

# Frontend Environment Update Script
# Updates frontend .env files with deployed contract addresses

echo "🔧 Updating Frontend Environment Files"
echo "======================================"

# Check if deployment addresses file exists
if [ ! -f "deployment-addresses.txt" ]; then
    echo "❌ deployment-addresses.txt not found"
    echo "Please create this file with the following format:"
    echo ""
    echo "VOTING_CONTRACT_ADDRESS=0x..."
    echo "NFT_CONTRACT_ADDRESS=0x..."
    echo "MARKETPLACE_CONTRACT_ADDRESS=0x..."
    echo "STAKING_TOKEN_ADDRESS=0x..."
    echo "REWARD_TOKEN_ADDRESS=0x..."
    echo "STAKING_POOL_ADDRESS=0x..."
    echo ""
    exit 1
fi

# Source the deployment addresses
source deployment-addresses.txt

# Update Voting dApp frontend
if [ -n "$VOTING_CONTRACT_ADDRESS" ]; then
    echo "🗳️  Updating Voting dApp frontend..."
    sed -i.bak "s/REACT_APP_CONTRACT_ADDRESS=.*/REACT_APP_CONTRACT_ADDRESS=$VOTING_CONTRACT_ADDRESS/" projects/voting-dapp/frontend/.env
    rm projects/voting-dapp/frontend/.env.bak
    echo "✅ Voting dApp frontend updated"
else
    echo "⚠️  VOTING_CONTRACT_ADDRESS not set"
fi

# Update NFT Marketplace frontend
if [ -n "$NFT_CONTRACT_ADDRESS" ] && [ -n "$MARKETPLACE_CONTRACT_ADDRESS" ]; then
    echo "🎨 Updating NFT Marketplace frontend..."
    sed -i.bak "s/REACT_APP_NFT_CONTRACT_ADDRESS=.*/REACT_APP_NFT_CONTRACT_ADDRESS=$NFT_CONTRACT_ADDRESS/" projects/nft-marketplace/frontend/.env
    sed -i.bak "s/REACT_APP_MARKETPLACE_CONTRACT_ADDRESS=.*/REACT_APP_MARKETPLACE_CONTRACT_ADDRESS=$MARKETPLACE_CONTRACT_ADDRESS/" projects/nft-marketplace/frontend/.env
    rm projects/nft-marketplace/frontend/.env.bak
    echo "✅ NFT Marketplace frontend updated"
else
    echo "⚠️  NFT contract addresses not set"
fi

# Update DeFi Protocol frontend
if [ -n "$STAKING_TOKEN_ADDRESS" ] && [ -n "$REWARD_TOKEN_ADDRESS" ] && [ -n "$STAKING_POOL_ADDRESS" ]; then
    echo "💰 Updating DeFi Protocol frontend..."
    sed -i.bak "s/REACT_APP_STAKING_TOKEN_ADDRESS=.*/REACT_APP_STAKING_TOKEN_ADDRESS=$STAKING_TOKEN_ADDRESS/" projects/defi-protocol/frontend/.env
    sed -i.bak "s/REACT_APP_REWARD_TOKEN_ADDRESS=.*/REACT_APP_REWARD_TOKEN_ADDRESS=$REWARD_TOKEN_ADDRESS/" projects/defi-protocol/frontend/.env
    sed -i.bak "s/REACT_APP_STAKING_POOL_ADDRESS=.*/REACT_APP_STAKING_POOL_ADDRESS=$STAKING_POOL_ADDRESS/" projects/defi-protocol/frontend/.env
    rm projects/defi-protocol/frontend/.env.bak
    echo "✅ DeFi Protocol frontend updated"
else
    echo "⚠️  DeFi contract addresses not set"
fi

echo ""
echo "======================================"
echo "✅ Frontend environments updated!"
echo ""
echo "You can now start the frontends with:"
echo "  ./scripts/start-all.sh"
