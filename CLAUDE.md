# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Smart Contract ABI Fetcher - A Next.js web application that allows users to fetch verified smart contract ABIs from various blockchain networks using Etherscan-compatible APIs.

## Architecture

- **Frontend**: Next.js 15 with TypeScript and Tailwind CSS
- **Backend**: Next.js API routes (`/api/abi`)
- **Deployment**: Configured for Railway deployment
- **Components**: Modular React components in `src/app/components/`

### Key Components
- `ChainSelector`: Network selection dropdown
- `AddressInput`: Contract address input with validation
- `ApiKeyInput`: Secure API key input field
- `AbiDisplay`: Formatted and raw ABI display with copy functionality
- `LoadingSpinner`: Loading indicator component

### Supported Networks
- Ethereum (Mainnet, Goerli, Sepolia)
- Binance Smart Chain (Mainnet, Testnet)
- Polygon (Mainnet, Mumbai)
- Arbitrum One
- Optimism
- Avalanche C-Chain
- Base (Mainnet, Sepolia)

## Development Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Railway-specific
npm run railway:build # Build command for Railway
npm run railway:start # Start command for Railway
```

## API Structure

### POST `/api/abi`
Fetches ABI from blockchain explorers.

**Request Body:**
```json
{
  "address": "0x...",
  "apiKey": "ETHERSCAN_API_KEY",
  "chain": "ethereum"
}
```

**Response:**
```json
{
  "success": true,
  "abi": [...],
  "address": "0x...",
  "chain": "Ethereum Mainnet",
  "chainId": "ethereum"
}
```

## Deployment

The application is configured for Railway deployment with:
- `railway.toml` configuration
- Node.js 18+ requirement
- Automatic builds using Nixpacks

## Environment Variables

No environment variables required. API keys are provided by users through the frontend interface.