'use client';

import { useState } from 'react';
import { ChainSelector } from './components/ChainSelector';
import { AddressInput } from './components/AddressInput';
import { ApiKeyInput } from './components/ApiKeyInput';
import { AbiDisplay } from './components/AbiDisplay';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ApiVersionToggle } from './components/ApiVersionToggle';

interface AbiFunction {
  type: string;
  name?: string;
  inputs?: { type: string; name: string; indexed?: boolean }[];
  outputs?: { type: string; name?: string }[];
  stateMutability?: string;
}

interface AbiResponse {
  success: boolean;
  abi?: AbiFunction[];
  address?: string;
  chain?: string;
  chainId?: string;
  error?: string;
}

export default function Home() {
  const [selectedChain, setSelectedChain] = useState('ethereum');
  const [contractAddress, setContractAddress] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [useV2Api, setUseV2Api] = useState(false);
  const [abiData, setAbiData] = useState<AbiResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFetchAbi = async () => {
    if (!contractAddress.trim()) {
      setError('Please enter a contract address');
      return;
    }

    if (!apiKey.trim()) {
      setError('Please enter an API key');
      return;
    }

    setIsLoading(true);
    setError(null);
    setAbiData(null);

    try {
      console.log('Making API request with:', {
        address: contractAddress.trim(),
        chain: selectedChain,
        useV2: useV2Api,
        apiKeyLength: apiKey.trim().length
      });

      const response = await fetch('/api/abi', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          address: contractAddress.trim(),
          apiKey: apiKey.trim(),
          chain: selectedChain,
          useV2: useV2Api,
        }),
      });

      console.log('Response status:', response.status);
      console.log('Response ok:', response.ok);

      let data: AbiResponse;
      
      try {
        data = await response.json();
      } catch {
        throw new Error('Invalid response from server. Please try again.');
      }

      if (!response.ok) {
        throw new Error(data.error || `HTTP error! status: ${response.status}`);
      }

      setAbiData(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      console.error('Fetch ABI error:', err);
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Smart Contract ABI Fetcher
            </h1>
            <p className="text-lg text-gray-600">
              Fetch verified smart contract ABIs from various blockchain networks
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <div className="mb-6">
              <ApiVersionToggle
                useV2={useV2Api}
                onToggle={setUseV2Api}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <ChainSelector
                  selectedChain={selectedChain}
                  onChainChange={setSelectedChain}
                />
              </div>
              <div>
                <ApiKeyInput
                  apiKey={apiKey}
                  onApiKeyChange={setApiKey}
                />
              </div>
            </div>

            <div className="mb-6">
              <AddressInput
                address={contractAddress}
                onAddressChange={setContractAddress}
              />
            </div>

            <div className="flex justify-center">
              <button
                onClick={handleFetchAbi}
                disabled={isLoading}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 
                         text-white font-semibold rounded-lg shadow-md transition-colors duration-200
                         flex items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <LoadingSpinner />
                    Fetching ABI...
                  </>
                ) : (
                  'Fetch ABI'
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-red-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <p className="text-red-800 font-medium">Error: {error}</p>
              </div>
            </div>
          )}

          {abiData && abiData.success && (
            <AbiDisplay abiData={abiData} />
          )}
        </div>
      </div>
    </div>
  );
}
