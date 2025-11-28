# Lethex - Multi-Chain Swap Platform

## Overview
Lethex is a production-grade multi-chain swap web application that uses LI.FI SDK/API as the core routing layer for on-chain and cross-chain swaps. The app preserves the existing WalletConnect UI and logic from the Reown AppKit example while providing a custom, non-boilerplate UI with a swap screen, dashboard, and landing sections.

## Technology Stack
- **Frontend Framework**: React 19.0.0
- **Build Tool**: Vite 6.4.1
- **TypeScript**: 5.9.3
- **Wallet Integration**: Reown AppKit 1.8.12
- **State Management**: Zustand
- **Routing**: React Router DOM
- **Animations**: Framer Motion
- **Cross-Chain Swaps**: LI.FI SDK
- **Blockchain Adapters**:
  - @reown/appkit-adapter-wagmi (for EVM chains)
  - @reown/appkit-adapter-solana (for Solana)
- **Additional Libraries**:
  - wagmi & viem (Ethereum interactions)
  - @solana/web3.js (Solana interactions)
  - @tanstack/react-query (data fetching)

## Project Structure
```
/
├── src/
│   ├── components/
│   │   ├── layout/           # Header, Layout, Footer components
│   │   └── swap/             # SwapCard, TokenSelector, ChainSelector
│   ├── config/               # App configuration (wallet setup, networks)
│   ├── pages/                # SwapPage, DashboardPage
│   ├── services/
│   │   ├── fees/             # Fee configuration (0.3% platform fee)
│   │   ├── lifi/             # LI.FI SDK integration
│   │   ├── tokens/           # Token registry with 70+ tokens
│   │   └── wallet/           # Wallet provider wrapper
│   ├── store/                # Zustand store for swap state
│   ├── styles/               # Global CSS styles
│   ├── types/                # TypeScript type definitions
│   ├── App.tsx               # Main app component with routing
│   └── main.tsx              # Entry point
├── public/                   # Static assets
├── vite.config.ts            # Vite configuration
└── package.json              # Dependencies
```

## Environment Variables
- `VITE_PROJECT_ID`: Reown/WalletConnect Project ID
- `VITE_LIFI_API_KEY`: LI.FI API key for cross-chain swaps
- `VITE_FEE_PERCENTAGE`: Platform fee percentage (default: 0.3%)
- `VITE_FEE_WALLET_ETH`: ETH fee collection wallet
- `VITE_FEE_WALLET_SOL`: Solana fee collection wallet

## Supported Blockchains
- Ethereum (ETH)
- Arbitrum (ARB)
- Polygon (MATIC)
- Optimism (OP)
- BNB Smart Chain (BSC)
- Avalanche (AVAX)
- Base
- Solana (SOL)

## Features
- **Multi-Chain Swaps**: Swap tokens across 30+ blockchains using LI.FI routing
- **Best Rate Aggregation**: LI.FI aggregates rates from multiple DEXs and bridges
- **Wallet Connection**: Support for 300+ wallets via Reown AppKit
- **Custom Token Support**: Add custom tokens by contract address
- **Transaction Dashboard**: View transaction history and status
- **Platform Fees**: 0.3% fee on swaps with configurable fee wallets
- **Beautiful UI**: Custom-designed dark theme with gradient accents

## Fee Configuration
- **Fee Percentage**: 0.3%
- **ETH Fee Wallet**: 0xBB9aFDf086B0d33421086b1D464DaEA1CB197D7E
- **Solana Fee Wallet**: HeNZH4vEc2htjYSPU9drniGkjbm9h1LotSKkVnb3ZWed

## Running the Project

### Development
```bash
npm run dev
```
The app will be available at http://localhost:5000

### Building for Production
```bash
npm run build
```
Build output will be in the `dist/` directory.

### Deployment
This project is configured for static deployment on Replit. The deployment will:
1. Run `npm run build` to compile the application
2. Serve the static files from the `dist/` directory

## Configuration

### Development Server
- Host: 0.0.0.0
- Port: 5000
- HMR configured for Replit environment

### Wallet Connection
The app uses a default Reown project ID for localhost development. For production:
1. Visit [Reown Dashboard](https://dashboard.reown.com)
2. Create a new project
3. Copy your Project ID
4. Set it as `VITE_PROJECT_ID` environment variable

### LI.FI Integration
1. Visit [LI.FI API](https://li.fi/api-docs)
2. Get your API key
3. Set it as `VITE_LIFI_API_KEY` environment variable

## Recent Changes
- **2025-11-27**: Complete Lethex implementation
  - Transformed from Reown AppKit example into Lethex swap platform
  - Integrated LI.FI SDK for cross-chain swap routing
  - Built custom UI with swap card, token/chain selectors, dashboard
  - Implemented modular service architecture (lifi, wallet, tokens, fees)
  - Added Zustand store for state management
  - Configured support for 8 major blockchains
  - Added 70+ tokens across all supported chains
  - Implemented 0.3% platform fee logic

## User Preferences
- Dark theme with purple gradient accents
- Preserve existing Reown AppKit wallet connection logic
- Use LI.FI as the routing layer for all swaps
- Fee wallets configured for ETH and Solana

## Notes
- The default project ID only works on localhost
- For production, you must obtain your own Reown Project ID and LI.FI API key
- Custom tokens can be added by entering contract address in the token selector
