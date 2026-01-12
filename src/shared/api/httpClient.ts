import axios from "axios";

import { requireEnv } from "@/shared/config/env";

export const httpClient = axios.create({
  baseURL: "https://api.openweathermap.org",
  timeout: 8000,
  params: {
    appid: requireEnv("owmApiKey"),
  },
});
