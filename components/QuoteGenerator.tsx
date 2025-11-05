
import React, { useState, useEffect, useCallback } from 'react';
import { getMotivationalQuote } from '../services/geminiService';
import type { Quote } from '../types';
import { LoadingSpinner } from './icons/LoadingSpinner';
import { RefreshIcon } from './icons/RefreshIcon';

const QuoteGenerator: React.FC = () => {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchQuote = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getMotivationalQuote();
      setQuote(data);
    } catch (err) {
      setError('Could not fetch a quote. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchQuote();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col items-center space-y-6 text-center">
      <h2 className="text-2xl font-bold text-content-primary">Quote of the Moment</h2>
      
      <div className="w-full min-h-[150px] bg-base-300/50 rounded-xl p-6 flex flex-col justify-center items-center">
        {isLoading ? (
          <LoadingSpinner />
        ) : error ? (
          <p className="text-red-400">{error}</p>
        ) : quote ? (
          <blockquote className="transform transition-all duration-500 ease-in-out animate-fade-in">
            <p className="text-xl md:text-2xl italic text-content-primary">"{quote.text}"</p>
            <footer className="mt-4 text-md text-content-secondary">- {quote.author}</footer>
          </blockquote>
        ) : null}
      </div>

      <button
        onClick={fetchQuote}
        disabled={isLoading}
        className="bg-brand-secondary text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-500 transition-colors duration-300 disabled:bg-base-300 disabled:cursor-not-allowed flex items-center justify-center"
      >
        <RefreshIcon className="h-5 w-5 mr-2" />
        New Quote
      </button>
    </div>
  );
};

export default QuoteGenerator;
