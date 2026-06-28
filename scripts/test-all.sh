#!/bin/bash

# Test Runner Script
# Runs all smart contract tests

echo "🧪 Running All Tests"
echo "===================="

# Voting dApp Tests
echo ""
echo "🗳️  Testing Voting System dApp..."
cd projects/voting-dapp/contracts
npx hardhat test
cd ../../..

# NFT Marketplace Tests
echo ""
echo "🎨 Testing NFT Marketplace..."
cd projects/nft-marketplace/contracts
npx hardhat test
cd ../../..

# DeFi Protocol Tests
echo ""
echo "💰 Testing DeFi Staking Protocol..."
cd projects/defi-protocol/contracts
npx hardhat test
cd ../../..

echo ""
echo "===================="
echo "✅ All Tests Complete!"
