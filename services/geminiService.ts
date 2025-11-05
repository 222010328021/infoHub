
import { GoogleGenAI, Type } from "@google/genai";
import type { WeatherData, ConversionResult, Quote } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const model = 'gemini-2.5-flash';

const weatherSchema = {
  type: Type.OBJECT,
  properties: {
    city: { type: Type.STRING, description: 'The name of the city.' },
    temperature: { type: Type.NUMBER, description: 'The current temperature in Celsius.' },
    condition: { type: Type.STRING, description: 'A brief description of the weather condition (e.g., "Sunny", "Cloudy").' },
    icon: { type: Type.STRING, description: 'A single emoji representing the weather condition (e.g., "☀️", "☁️", "🌧️").' }
  },
  required: ['city', 'temperature', 'condition', 'icon']
};

const currencySchema = {
    type: Type.OBJECT,
    properties: {
        inrAmount: { type: Type.NUMBER, description: 'The original amount in INR.' },
        usd: { type: Type.NUMBER, description: 'The converted amount in United States Dollar (USD).' },
        eur: { type: Type.NUMBER, description: 'The converted amount in Euro (EUR).' }
    },
    required: ['inrAmount', 'usd', 'eur']
};

const quoteSchema = {
    type: Type.OBJECT,
    properties: {
        text: { type: Type.STRING, description: 'The motivational quote text.' },
        author: { type: Type.STRING, description: 'The author of the quote. If unknown, use "Unknown".' }
    },
    required: ['text', 'author']
};

export const getWeatherInfo = async (city: string): Promise<WeatherData> => {
  const prompt = `Provide the current weather for ${city}. Give me the temperature in Celsius, a brief weather condition, and a single representative emoji.`;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: weatherSchema,
    },
  });
  
  const jsonText = response.text.trim();
  return JSON.parse(jsonText) as WeatherData;
};


export const convertCurrency = async (amount: number): Promise<ConversionResult> => {
    const prompt = `Convert ${amount} INR to USD and EUR. Provide the original INR amount and the converted amounts for USD and EUR.`;

    const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: currencySchema,
        },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as ConversionResult;
};

export const getMotivationalQuote = async (): Promise<Quote> => {
    const prompt = 'Generate a short, impactful, and well-known motivational quote. Provide the quote text and the author.';

    const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: quoteSchema,
        },
    });
    
    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as Quote;
};
