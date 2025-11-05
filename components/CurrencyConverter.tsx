
import React, { useState } from 'react';
import { convertCurrency } from '../services/geminiService';
import type { ConversionResult } from '../types';
import { LoadingSpinner } from './icons/LoadingSpinner';

const CurrencyConverter: React.FC = () => {
  const [amount, setAmount] = useState('');
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleConvert = async (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setError('Please enter a valid positive amount.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await convertCurrency(numericAmount);
      setResult(data);
    } catch (err) {
      setError('Could not perform currency conversion. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-6">
      <h2 className="text-2xl font-bold text-content-primary">Currency Converter</h2>
      <form onSubmit={handleConvert} className="w-full flex flex-col sm:flex-row gap-2">
        <div className="relative flex-grow">
          <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">INR</span>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            className="w-full bg-base-300 text-content-primary placeholder-gray-500 pl-12 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-secondary transition"
            disabled={isLoading}
            min="0.01"
            step="0.01"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="bg-brand-secondary text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-500 transition-colors duration-300 disabled:bg-base-300 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? <LoadingSpinner /> : 'Convert'}
        </button>
      </form>

      {error && <p className="text-red-400 mt-4 text-center">{error}</p>}
      
      {result && (
        <div className="w-full bg-base-300/50 rounded-xl p-6 mt-6 space-y-4 transform transition-all duration-500 ease-in-out animate-fade-in">
          <p className="text-center text-lg text-content-secondary">
            {result.inrAmount.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })} is equal to:
          </p>
          <div className="flex justify-around text-center">
            <div>
              <p className="text-3xl font-bold text-content-primary">
                {result.usd.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
              </p>
              <p className="text-sm text-gray-400">US Dollar</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-content-primary">
                {result.eur.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}
              </p>
              <p className="text-sm text-gray-400">Euro</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CurrencyConverter;
