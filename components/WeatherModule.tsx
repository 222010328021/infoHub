
import React, { useState } from 'react';
import { getWeatherInfo } from '../services/geminiService';
import type { WeatherData } from '../types';
import { LoadingSpinner } from './icons/LoadingSpinner';

const WeatherModule: React.FC = () => {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFetchWeather = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!city.trim()) {
      setError('Please enter a city name.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setWeatherData(null);
    try {
      const data = await getWeatherInfo(city);
      setWeatherData(data);
    } catch (err) {
      setError('Could not fetch weather data. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-6">
      <h2 className="text-2xl font-bold text-content-primary">Weather Information</h2>
      <form onSubmit={handleFetchWeather} className="w-full flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name (e.g., London)"
          className="flex-grow bg-base-300 text-content-primary placeholder-gray-500 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-secondary transition"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading}
          className="bg-brand-secondary text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-500 transition-colors duration-300 disabled:bg-base-300 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? <LoadingSpinner /> : 'Get Weather'}
        </button>
      </form>

      {error && <p className="text-red-400 mt-4 text-center">{error}</p>}

      {weatherData && (
        <div className="w-full bg-base-300/50 rounded-xl p-6 mt-6 text-center transform transition-all duration-500 ease-in-out animate-fade-in">
          <p className="text-7xl mb-4">{weatherData.icon}</p>
          <h3 className="text-3xl font-bold text-content-primary">{weatherData.city}</h3>
          <p className="text-5xl font-light text-content-primary mt-2">{weatherData.temperature}°C</p>
          <p className="text-lg text-content-secondary mt-1">{weatherData.condition}</p>
        </div>
      )}
    </div>
  );
};

export default WeatherModule;
