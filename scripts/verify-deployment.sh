#!/bin/bash

# Deployment Verification Script
# Verifies that contracts are deployed and accessible

echo "🔍 Verifying Deployment"
echo "======================"

# Check if deployment addresses file exists
if [ ! -f "deployment-addresses.txt" ]; then
    echo "❌ deployment-addresses.txt not found"
    echo "Please deploy contracts first and update the addresses file"
    exit 1
fi

source deployment-addresses.txt

# Function to check if address is valid
check_address() {
    local address=$1
    local name=$2
    
    if [ -z "$address" ] || [ "$address" = "0x..." ]; then
        echo "❌ $name: Not deployed or address not set"
        return 1
    fi
    
    if [[ ! $address =~ ^0x[a-fA-F0-9]{40}$ ]]; then
        echo "❌ $name: Invalid address format"
        return 1
    fi
    
    echo "✅ $name: $address"
    return 0
}

# Check all addresses
check_address "$VOTING_CONTRACT_ADDRESS" "Voting Contract"
check_address "$NFT_CONTRACT_ADDRESS" "NFT Contract"
check_address "$MARKETPLACE_CONTRACT_ADDRESS" "Marketplace Contract"
check_address "$STAKING_TOKEN_ADDRESS" "Staking Token"
check_address "$REWARD_TOKEN_ADDRESS" "Reward Token"
check_address "$STAKING_POOL_ADDRESS" "Staking Pool"

echo ""
echo "======================"
echo "Verification Complete!"
