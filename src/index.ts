import express from 'express';
import { ParameterType, ToolsService, tool } from '@optimizely-opal/opal-tools-sdk';

const app = express();
const PORT = process.env.PORT || 8000;
app.use(express.json());

new ToolsService(app);

// Add your common routes here
app.get('/', async (_req, res) => {
  res.send('Hello, TypeScript with Express!');
});

app.get('/_status', async (_req, res) => {
  console.log('All Ok! Github-Action\n App running...');
  res.status(200).send('All Ok! Github-Action');
});

interface WeatherParameters {
  location: string;
  units?: string;
}

interface ExchangeRateParameters {
  from: string;
  to: string;
}

class Tools {
  @tool({
    name: 'get_weather',
    description: 'Gets current weather for a location',
    parameters: [
      {
        name: "location",
        type: ParameterType.String,
        description: "The location to get the weather for (e.g., 'New York')",
        required: true,
      }
    ]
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
    parameters: [
      {
        name: "from",
        type: ParameterType.String,
        description: "The currency code to convert from (e.g., 'USD')",
        required: true,
      },
      {
        name: "to",
        type: ParameterType.String,
        description: "The currency code to convert to (e.g., 'EUR')",
        required: true,
      }
    ]
  })
  async getExchangeRate(body: any) {
    const params: ExchangeRateParameters = body.parameters ?? body;

    if (!params.from || !params.to) {
      throw new Error('Missing required parameters: from and to');
    }

    const { from, to } = params;

    // Dummy exchange rate
    const rate = 121.15;

    return {
      from,
      to,
      rate,
    };
  }
}

new Tools();

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
