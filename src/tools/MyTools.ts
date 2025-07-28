import { tool } from "@optimizely-opal/opal-tools-sdk";

interface WeatherParameters {
  location: string;
  units?: string;
}

interface ExchangeRateParameters {
  from: string;
  to: string;
}

export class MyTools {
  @tool({
    name: 'get_weather',
    description: 'Gets current weather for a location',
  })
  async getWeather(body: any) {
    const params: WeatherParameters = body.parameters ?? body;
    if (!params.location) {
      throw new Error('Missing required parameter: location');
    }

    const { location, units = 'metric' } = params;

    return {
      location,
      temperature: 34,
      units,
      condition: 'sunny',
    };
  }

  @tool({
    name: 'get_exchange_rate',
    description: 'Get the exchange rate between two currencies',
  })
  async getExchangeRate(body: any) {
    const params: ExchangeRateParameters = body.parameters ?? body;
    if (!params.from || !params.to) {
      throw new Error('Missing required parameters: from and to');
    }

    const { from, to } = params;
    const rate = 1.1; // Dummy

    return {
      from,
      to,
      rate,
    };
  }
}
