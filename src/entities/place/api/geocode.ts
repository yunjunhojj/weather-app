import { httpClient } from "@/shared/api/httpClient";

export type GeocodeLocation = {
  name: string;
  lat: number;
  lon: number;
  country?: string;
  state?: string;
};

export async function fetchForwardGeocode(query: string, limit = 5) {
  const normalizedQuery = query.toLowerCase().includes("kr")
    ? query
    : `${query}, KR`;
  const response = await httpClient.get<GeocodeLocation[]>("/geo/1.0/direct", {
    params: {
      q: normalizedQuery,
      limit,
    },
  });

  return response.data;
}

export async function fetchReverseGeocode(lat: number, lon: number, limit = 1) {
  const response = await httpClient.get<GeocodeLocation[]>("/geo/1.0/reverse", {
    params: {
      lat,
      lon,
      limit,
    },
  });

  return response.data;
}
