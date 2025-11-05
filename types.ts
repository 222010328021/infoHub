
export interface WeatherData {
  city: string;
  temperature: number;
  condition: string;
  icon: string;
}

export interface ConversionResult {
  inrAmount: number;
  usd: number;
  eur: number;
}

export interface Quote {
  text: string;
  author: string;
}
