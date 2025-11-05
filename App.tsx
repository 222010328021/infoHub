
import React, { useState } from 'react';
import WeatherModule from './components/WeatherModule';
import CurrencyConverter from './components/CurrencyConverter';
import QuoteGenerator from './components/QuoteGenerator';
import { WeatherIcon } from './components/icons/WeatherIcon';
import { CurrencyIcon } from './components/icons/CurrencyIcon';
import { QuoteIcon } from './components/icons/QuoteIcon';

type Tab = 'weather' | 'currency' | 'quote';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('weather');

  const renderContent = () => {
    switch (activeTab) {
      case 'weather':
        return <WeatherModule />;
      case 'currency':
        return <CurrencyConverter />;
      case 'quote':
        return <QuoteGenerator />;
      default:
        return <WeatherModule />;
    }
  };

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'weather', label: 'Weather', icon: <WeatherIcon className="h-5 w-5 mr-2" /> },
    { id: 'currency', label: 'Currency', icon: <CurrencyIcon className="h-5 w-5 mr-2" /> },
    { id: 'quote', label: 'Quote', icon: <QuoteIcon className="h-5 w-5 mr-2" /> },
  ];

  return (
    <div className="min-h-screen bg-base-100 text-content-primary flex flex-col items-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-secondary to-blue-400">
            InfoHub
          </h1>
          <p className="text-content-secondary mt-2">Your AI-Powered Information Dashboard</p>
        </header>

        <main className="bg-base-200 rounded-xl shadow-2xl overflow-hidden">
          <div className="border-b border-base-300">
            <nav className="flex" aria-label="Tabs">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex-1 py-4 px-1 text-center text-sm font-medium flex items-center justify-center
                    transition-colors duration-200 ease-in-out
                    ${
                      activeTab === tab.id
                        ? 'text-brand-secondary border-b-2 border-brand-secondary'
                        : 'text-content-secondary hover:text-content-primary hover:bg-base-300/50'
                    }
                  `}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
          
          <div className="p-6 sm:p-8">
            {renderContent()}
          </div>
        </main>
        
        <footer className="text-center mt-8 text-sm text-gray-500">
            <p>Powered by Google Gemini</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
