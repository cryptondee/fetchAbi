# Smart Contract ABI Fetcher

A modern web application built with Next.js that allows you to easily fetch verified smart contract ABIs from various blockchain networks using Etherscan-compatible APIs.

![ABI Fetcher Demo](https://img.shields.io/badge/status-ready%20for%20deployment-green.svg)

## Features

- 🌐 **Multi-Chain Support**: Ethereum, BSC, Polygon, Arbitrum, Optimism, Avalanche, Base
- 🔄 **API Version Support**: Choose between Etherscan API v1 (stable) or v2 (unified)
- 🔍 **Smart Validation**: Real-time contract address validation
- 🔒 **Secure API Key Input**: Protected input fields for API keys
- 📋 **Copy to Clipboard**: Easy copying of ABIs and function signatures
- 🎨 **Clean UI**: Modern, responsive design with Tailwind CSS
- ⚡ **Fast Performance**: Built with Next.js 15 and optimized for speed

## Supported Networks

- **Ethereum**: Mainnet, Goerli, Sepolia
- **Binance Smart Chain**: Mainnet, Testnet
- **Polygon**: Mainnet, Mumbai Testnet
- **Arbitrum One**
- **Optimism**
- **Avalanche C-Chain**
- **Base**: Mainnet, Sepolia Testnet

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- An Etherscan API key (free at [etherscan.io/apis](https://etherscan.io/apis))

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd fetchABI
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Usage

1. **Choose API Version**: Toggle between v1 (stable, chain-specific) or v2 (unified, single endpoint)
2. **Select Network**: Choose from the supported blockchain networks
3. **Enter API Key**: Input your Etherscan API key (works across all networks)
4. **Enter Contract Address**: Paste the smart contract address (0x...)
5. **Fetch ABI**: Click the button to retrieve the ABI

The application will display the ABI in both formatted and raw JSON views, with copy-to-clipboard functionality.

## Deployment

### Deploy to Railway

[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/template/new)

1. Fork this repository
2. Connect your Railway account to GitHub
3. Create a new project from this repository
4. Railway will automatically detect the configuration and deploy

The app includes:
- `railway.toml` for Railway configuration
- Automatic build detection with Nixpacks
- Node.js 18+ runtime requirement

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

### Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy)

## API Reference

### POST `/api/abi`

Fetch a smart contract's ABI.

**Request Body:**
```json
{
  "address": "0x1234567890123456789012345678901234567890",
  "apiKey": "YOUR_ETHERSCAN_API_KEY", 
  "chain": "ethereum",
  "useV2": false
}
```

**Response:**
```json
{
  "success": true,
  "abi": [...],
  "address": "0x1234567890123456789012345678901234567890",
  "chain": "Ethereum Mainnet",
  "chainId": "ethereum"
}
```

**Supported Chain IDs:**
- `ethereum`, `goerli`, `sepolia`
- `bsc`, `bsc_testnet`
- `polygon`, `mumbai`  
- `arbitrum`, `optimism`, `avalanche`
- `base`, `base_sepolia`

**API Version Options:**
- `useV2: false` - Use traditional v1 APIs with chain-specific endpoints (more stable)
- `useV2: true` - Use unified v2 API with single endpoint and chain IDs

## Development

### Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Project Structure

```
src/
├── app/
│   ├── api/abi/route.ts     # ABI fetching API endpoint
│   ├── components/          # React components
│   │   ├── ChainSelector.tsx
│   │   ├── AddressInput.tsx
│   │   ├── ApiKeyInput.tsx
│   │   ├── AbiDisplay.tsx
│   │   └── LoadingSpinner.tsx
│   └── page.tsx             # Main application page
├── globals.css              # Global styles
└── layout.tsx               # Root layout
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you encounter any issues or have questions:

1. Check the [Issues](../../issues) page
2. Create a new issue with details about your problem
3. Include steps to reproduce and expected behavior

---

Built with ❤️ using [Next.js](https://nextjs.org/) and [Tailwind CSS](https://tailwindcss.com/)