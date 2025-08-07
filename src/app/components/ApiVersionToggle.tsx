interface ApiVersionToggleProps {
  useV2: boolean;
  onToggle: (useV2: boolean) => void;
}

export function ApiVersionToggle({ useV2, onToggle }: ApiVersionToggleProps) {
  return (
    <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
      <div className="flex-1">
        <div className="flex items-center">
          <h3 className="text-sm font-medium text-blue-900">
            API Version
          </h3>
          <span className={`ml-2 px-2 py-1 text-xs font-semibold rounded-full ${
            useV2 
              ? 'bg-blue-100 text-blue-800' 
              : 'bg-gray-100 text-gray-800'
          }`}>
            {useV2 ? 'v2' : 'v1'}
          </span>
        </div>
        <p className="text-sm text-blue-700 mt-1">
          {useV2 
            ? 'Single API key works across all chains (unified endpoint)'
            : 'Traditional chain-specific endpoints (more stable)'
          }
        </p>
      </div>
      <div className="ml-4">
        <button
          onClick={() => onToggle(!useV2)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
            useV2 ? 'bg-blue-600' : 'bg-gray-200'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-lg ring-0 transition-transform ${
              useV2 ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
    </div>
  );
}