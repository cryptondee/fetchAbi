interface AddressInputProps {
  address: string;
  onAddressChange: (address: string) => void;
}

export function AddressInput({ address, onAddressChange }: AddressInputProps) {
  const isValidAddress = (addr: string) => {
    return /^0x[a-fA-F0-9]{40}$/.test(addr);
  };

  const hasValue = address.trim().length > 0;
  const isValid = hasValue ? isValidAddress(address) : true;

  return (
    <div>
      <label htmlFor="address-input" className="block text-sm font-medium text-gray-700 mb-2">
        Contract Address
      </label>
      <div className="relative">
        <input
          id="address-input"
          type="text"
          value={address}
          onChange={(e) => onAddressChange(e.target.value)}
          placeholder="0x..."
          className={`w-full px-4 py-3 border rounded-lg shadow-sm focus:ring-2 focus:border-transparent transition-colors duration-200 ${
            isValid
              ? 'border-gray-300 focus:ring-blue-500'
              : 'border-red-300 focus:ring-red-500'
          }`}
        />
        {hasValue && (
          <div className="absolute inset-y-0 right-0 flex items-center px-3">
            {isValid ? (
              <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
          </div>
        )}
      </div>
      {hasValue && !isValid && (
        <p className="mt-1 text-sm text-red-600">
          Please enter a valid Ethereum address (0x followed by 40 hexadecimal characters)
        </p>
      )}
      <p className="mt-1 text-xs text-gray-500">
        Enter the contract address you want to fetch the ABI for
      </p>
    </div>
  );
}