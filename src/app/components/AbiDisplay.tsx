import { useState } from 'react';

interface AbiFunction {
  type: string;
  name?: string;
  inputs?: { type: string; name: string; indexed?: boolean }[];
  outputs?: { type: string; name?: string }[];
  stateMutability?: string;
}

interface AbiDisplayProps {
  abiData: {
    success: boolean;
    abi?: AbiFunction[];
    address?: string;
    chain?: string;
    chainId?: string;
  };
}

export function AbiDisplay({ abiData }: AbiDisplayProps) {
  const [activeTab, setActiveTab] = useState<'formatted' | 'raw'>('formatted');
  const [copiedMessage, setCopiedMessage] = useState<string | null>(null);

  if (!abiData.success || !abiData.abi) {
    return null;
  }

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessage(`${type} copied to clipboard!`);
      setTimeout(() => setCopiedMessage(null), 2000);
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
    }
  };

  const formatFunction = (item: AbiFunction) => {
    if (item.type === 'function') {
      const inputs = item.inputs?.map((input) => `${input.type} ${input.name}`).join(', ') || '';
      const outputs = item.outputs?.map((output) => output.type).join(', ') || '';
      const stateMutability = item.stateMutability ? ` ${item.stateMutability}` : '';
      return `function ${item.name}(${inputs})${stateMutability}${outputs ? ` returns (${outputs})` : ''}`;
    }
    
    if (item.type === 'event') {
      const inputs = item.inputs?.map((input) => `${input.type} ${input.indexed ? 'indexed ' : ''}${input.name}`).join(', ') || '';
      return `event ${item.name}(${inputs})`;
    }
    
    if (item.type === 'constructor') {
      const inputs = item.inputs?.map((input) => `${input.type} ${input.name}`).join(', ') || '';
      return `constructor(${inputs})`;
    }

    return `${item.type} ${item.name || ''}`;
  };

  const functions = abiData.abi.filter(item => item.type === 'function');
  const events = abiData.abi.filter(item => item.type === 'event');
  const constructors = abiData.abi.filter(item => item.type === 'constructor');
  const fallbacks = abiData.abi.filter(item => item.type === 'fallback' || item.type === 'receive');

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="bg-green-50 border-b border-green-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-green-800">ABI Retrieved Successfully!</h2>
            <p className="text-sm text-green-600 mt-1">
              Contract: <span className="font-mono">{abiData.address}</span> on {abiData.chain}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <div className="bg-green-100 px-3 py-1 rounded-full">
              <span className="text-xs font-medium text-green-800">
                {abiData.abi.length} items
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="flex space-x-4 mb-6">
          <button
            onClick={() => setActiveTab('formatted')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
              activeTab === 'formatted'
                ? 'bg-blue-100 text-blue-700 border border-blue-200'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Formatted View
          </button>
          <button
            onClick={() => setActiveTab('raw')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
              activeTab === 'raw'
                ? 'bg-blue-100 text-blue-700 border border-blue-200'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Raw JSON
          </button>
        </div>

        {copiedMessage && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
            <p className="text-green-800 text-sm">{copiedMessage}</p>
          </div>
        )}

        {activeTab === 'formatted' && (
          <div className="space-y-6">
            {functions.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-800">
                    Functions ({functions.length})
                  </h3>
                  <button
                    onClick={() => copyToClipboard(JSON.stringify(functions, null, 2), 'Functions')}
                    className="text-sm text-blue-600 hover:text-blue-800"
                  >
                    Copy Functions
                  </button>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 max-h-64 overflow-y-auto">
                  <div className="space-y-2 font-mono text-sm">
                    {functions.map((func, index) => (
                      <div key={index} className="text-gray-800">
                        {formatFunction(func)}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {events.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-800">
                    Events ({events.length})
                  </h3>
                  <button
                    onClick={() => copyToClipboard(JSON.stringify(events, null, 2), 'Events')}
                    className="text-sm text-blue-600 hover:text-blue-800"
                  >
                    Copy Events
                  </button>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 max-h-64 overflow-y-auto">
                  <div className="space-y-2 font-mono text-sm">
                    {events.map((event, index) => (
                      <div key={index} className="text-gray-800">
                        {formatFunction(event)}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {(constructors.length > 0 || fallbacks.length > 0) && (
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Special Functions
                </h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="space-y-2 font-mono text-sm">
                    {constructors.map((item, index) => (
                      <div key={`constructor-${index}`} className="text-gray-800">
                        {formatFunction(item)}
                      </div>
                    ))}
                    {fallbacks.map((item, index) => (
                      <div key={`fallback-${index}`} className="text-gray-800">
                        {formatFunction(item)}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'raw' && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-gray-800">Raw ABI JSON</h3>
              <button
                onClick={() => copyToClipboard(JSON.stringify(abiData.abi, null, 2), 'ABI JSON')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                Copy ABI
              </button>
            </div>
            <div className="bg-gray-900 text-gray-100 rounded-lg p-4 max-h-96 overflow-auto">
              <pre className="text-sm">
                <code>{JSON.stringify(abiData.abi, null, 2)}</code>
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}