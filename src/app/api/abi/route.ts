import { NextRequest, NextResponse } from 'next/server';

interface EtherscanResponse {
  status: string;
  message: string;
  result: string;
}

interface ChainConfig {
  baseUrl: string;
  name: string;
}

// Map internal chain IDs to Etherscan v2 chain IDs
function getV2ChainId(chain: string): string {
  const v2ChainMapping: Record<string, string> = {
    ethereum: '1',
    goerli: '5',
    sepolia: '11155111',
    bsc: '56',
    bsc_testnet: '97',
    polygon: '137',
    mumbai: '80001',
    arbitrum: '42161',
    optimism: '10',
    avalanche: '43114',
    base: '8453',
    base_sepolia: '84532',
  };
  
  const chainId = v2ChainMapping[chain];
  if (!chainId) {
    throw new Error(`Unsupported chain for v2 API: ${chain}`);
  }
  return chainId;
}

const CHAIN_CONFIGS: Record<string, ChainConfig> = {
  ethereum: {
    baseUrl: 'https://api.etherscan.io/api',
    name: 'Ethereum Mainnet',
  },
  goerli: {
    baseUrl: 'https://api-goerli.etherscan.io/api',
    name: 'Ethereum Goerli',
  },
  sepolia: {
    baseUrl: 'https://api-sepolia.etherscan.io/api',
    name: 'Ethereum Sepolia',
  },
  bsc: {
    baseUrl: 'https://api.bscscan.com/api',
    name: 'Binance Smart Chain',
  },
  bsc_testnet: {
    baseUrl: 'https://api-testnet.bscscan.com/api',
    name: 'BSC Testnet',
  },
  polygon: {
    baseUrl: 'https://api.polygonscan.com/api',
    name: 'Polygon',
  },
  mumbai: {
    baseUrl: 'https://api-testnet.polygonscan.com/api',
    name: 'Polygon Mumbai',
  },
  arbitrum: {
    baseUrl: 'https://api.arbiscan.io/api',
    name: 'Arbitrum One',
  },
  optimism: {
    baseUrl: 'https://api-optimistic.etherscan.io/api',
    name: 'Optimism',
  },
  avalanche: {
    baseUrl: 'https://api.snowtrace.io/api',
    name: 'Avalanche C-Chain',
  },
  base: {
    baseUrl: 'https://api.basescan.org/api',
    name: 'Base',
  },
  base_sepolia: {
    baseUrl: 'https://api-sepolia.basescan.org/api',
    name: 'Base Sepolia',
  },
};

export async function POST(request: NextRequest) {
  try {
    const { address, apiKey, chain, useV2 = false } = await request.json();

    if (!address || !apiKey || !chain) {
      return NextResponse.json(
        { error: 'Missing required parameters: address, apiKey, and chain' },
        { status: 400 }
      );
    }

    // Validate Ethereum address format
    const addressRegex = /^0x[a-fA-F0-9]{40}$/;
    if (!addressRegex.test(address)) {
      return NextResponse.json(
        { error: 'Invalid contract address format' },
        { status: 400 }
      );
    }

    let url: URL;
    let chainName: string;

    if (useV2) {
      // Use Etherscan API v2 - single endpoint with chain parameter
      try {
        const chainId = getV2ChainId(chain);
        url = new URL('https://api.etherscan.io/v2/api');
        url.searchParams.append('chainid', chainId);
        chainName = `${chain} (via Etherscan v2)`;
      } catch (v2Error) {
        return NextResponse.json(
          { error: `V2 API error: ${v2Error instanceof Error ? v2Error.message : 'Unknown error'}` },
          { status: 400 }
        );
      }
    } else {
      // Use traditional v1 API - chain-specific endpoints
      const chainConfig = CHAIN_CONFIGS[chain];
      if (!chainConfig) {
        return NextResponse.json(
          { error: `Unsupported chain: ${chain}. Supported chains: ${Object.keys(CHAIN_CONFIGS).join(', ')}` },
          { status: 400 }
        );
      }
      url = new URL(chainConfig.baseUrl);
      chainName = chainConfig.name;
    }

    url.searchParams.append('module', 'contract');
    url.searchParams.append('action', 'getabi');
    url.searchParams.append('address', address);
    url.searchParams.append('apikey', apiKey);

    console.log(`Fetching ABI from: ${url.toString()}`);
    const response = await fetch(url.toString());
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`HTTP error ${response.status}: ${errorText}`);
      return NextResponse.json(
        { error: `HTTP error: ${response.status} ${response.statusText}` },
        { status: response.status }
      );
    }

    let data: EtherscanResponse;
    const responseText = await response.text();
    
    try {
      data = JSON.parse(responseText);
    } catch {
      console.error('Failed to parse response as JSON:', responseText);
      return NextResponse.json(
        { error: 'Invalid response format from API. Please check your API key and try again.' },
        { status: 500 }
      );
    }

    if (data.status !== '1') {
      let errorMessage = 'Failed to fetch ABI';
      
      if (data.message === 'NOTOK') {
        if (data.result === 'Contract source code not verified') {
          errorMessage = 'Contract source code not verified on this network';
        } else if (data.result === 'Invalid API Key') {
          errorMessage = 'Invalid API key provided';
        } else {
          errorMessage = data.result;
        }
      }
      
      return NextResponse.json(
        { error: errorMessage },
        { status: 400 }
      );
    }

    let parsedAbi;
    try {
      parsedAbi = JSON.parse(data.result);
    } catch {
      return NextResponse.json(
        { error: 'Invalid ABI format received from API' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      abi: parsedAbi,
      address,
      chain: chainName,
      chainId: chain,
    });

  } catch (error) {
    console.error('Error fetching ABI:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'ABI Fetcher API - Use POST method',
    supportedChains: Object.entries(CHAIN_CONFIGS).map(([key, config]) => ({
      id: key,
      name: config.name,
    })),
  });
}