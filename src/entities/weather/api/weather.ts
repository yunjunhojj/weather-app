import axios from "axios";

import { httpClient } from "@/shared/api/httpClient";

export type CurrentWeatherResponse = {
  dt: number;
  main: {
    temp: number;
    temp_min: number;
    temp_max: number;
  };
  weather: Array<{
    description: string;
    icon: string;
  }>;
};

export type ForecastResponse = {
  list: Array<{
    dt: number;
    main: {
      temp: number;
    };
    weather: Array<{
      description: string;
      icon: string;
    }>;
  }>;
};

export async function fetchCurrentWeather(lat: number, lon: number) {
  try {
    const response = await httpClient.get<CurrentWeatherResponse>(
      "/data/2.5/weather",
      {
        params: {
          lat,
          lon,
          units: "metric",
        },
      },
    );

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null;
    }
    throw error;
  }
}

export async function fetchHourlyForecast(lat: number, lon: number) {
  try {
    const response = await httpClient.get<ForecastResponse>(
      "/data/2.5/forecast",
      {
        params: {
          lat,
          lon,
          units: "metric",
        },
      },
    );

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null;
    }
    throw error;
  }
}
