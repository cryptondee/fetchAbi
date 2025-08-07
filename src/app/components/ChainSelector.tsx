interface ChainSelectorProps {
  selectedChain: string;
  onChainChange: (chain: string) => void;
}

const chains = [
  { id: 'ethereum', name: 'Ethereum Mainnet', color: 'bg-blue-500' },
  { id: 'goerli', name: 'Ethereum Goerli', color: 'bg-blue-400' },
  { id: 'sepolia', name: 'Ethereum Sepolia', color: 'bg-blue-400' },
  { id: 'bsc', name: 'Binance Smart Chain', color: 'bg-yellow-500' },
  { id: 'bsc_testnet', name: 'BSC Testnet', color: 'bg-yellow-400' },
  { id: 'polygon', name: 'Polygon', color: 'bg-purple-500' },
  { id: 'mumbai', name: 'Polygon Mumbai', color: 'bg-purple-400' },
  { id: 'arbitrum', name: 'Arbitrum One', color: 'bg-cyan-500' },
  { id: 'optimism', name: 'Optimism', color: 'bg-red-500' },
  { id: 'avalanche', name: 'Avalanche C-Chain', color: 'bg-red-600' },
  { id: 'base', name: 'Base', color: 'bg-blue-700' },
  { id: 'base_sepolia', name: 'Base Sepolia', color: 'bg-blue-600' },
];

export function ChainSelector({ selectedChain, onChainChange }: ChainSelectorProps) {
  return (
    <div>
      <label htmlFor="chain-select" className="block text-sm font-medium text-gray-700 mb-2">
        Select Network
      </label>
      <div className="relative">
        <select
          id="chain-select"
          value={selectedChain}
          onChange={(e) => onChainChange(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 appearance-none cursor-pointer"
        >
          {chains.map((chain) => (
            <option key={chain.id} value={chain.id}>
              {chain.name}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      <div className="flex items-center mt-2">
        <div className={`w-3 h-3 rounded-full mr-2 ${chains.find(c => c.id === selectedChain)?.color || 'bg-gray-400'}`}></div>
        <span className="text-sm text-gray-600">
          {chains.find(c => c.id === selectedChain)?.name || 'Unknown Network'}
        </span>
      </div>
    </div>
  );
}