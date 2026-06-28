# Contributing to Blockchain Portfolio

This is a portfolio project demonstrating blockchain development skills. While contributions are welcome, please understand this is primarily for educational and portfolio purposes.

## Development Setup

1. Fork the repository
2. Clone your fork
3. Create a feature branch
4. Make your changes
5. Test thoroughly
6. Submit a pull request

## Code Style

- Use Solidity 0.8.19+ for smart contracts
- Follow OpenZeppelin best practices
- Use React 18+ for frontends
- Follow ESLint rules
- Add comments for complex logic

## Testing

All smart contracts must have comprehensive tests:

```bash
cd projects/[project]/contracts
npx hardhat test
```

## Documentation

Update READMEs when:
- Adding new features
- Changing deployment process
- Updating dependencies
- Fixing critical bugs

## Smart Contract Guidelines

- Use OpenZeppelin contracts where possible
- Implement proper access control
- Add event emissions for state changes
- Include NatSpec comments
- Gas optimize where reasonable

## Frontend Guidelines

- Use ethers.js v6 for Web3 interaction
- Handle errors gracefully
- Add loading states
- Support mobile responsive design
- Include wallet connection status

## Security

- Never commit private keys or sensitive data
- Use environment variables for configuration
- Follow security best practices
- Audit contracts before mainnet deployment

## Project Structure

```
blockchain-portfolio/
├── projects/
│   ├── voting-dapp/
│   │   ├── contracts/      # Smart contracts
│   │   └── frontend/       # React app
│   ├── nft-marketplace/
│   ├── defi-protocol/
│   └── blockchain-explorer/
├── README.md
├── DEPLOYMENT_GUIDE.md
└── QUICK_START.md
```

## Issues

When reporting issues, include:
- Project name
- Steps to reproduce
- Expected vs actual behavior
- Environment details
- Error messages

## License

MIT License - See LICENSE file for details
