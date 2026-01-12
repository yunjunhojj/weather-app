import { httpClient } from "@/shared/api/httpClient";

export type GeocodeLocation = {
  name: string;
  lat: number;
  lon: number;
  country?: string;
  state?: string;
};

export async function fetchForwardGeocode(query: string, limit = 5) {
  const normalized = query.replace(/-/g, " ").trim();
  const parts = normalized.split(/\s+/).filter(Boolean);
  const candidates = new Set<string>();

  candidates.add(normalized);
  candidates.add(`${normalized}, KR`);
  if (parts.length > 1) {
    candidates.add(`${parts.join(", ")}, KR`);
    candidates.add(`${[...parts].reverse().join(", ")}, KR`);
    candidates.add(`${parts[1]}, ${parts[0]}, KR`);
  }
  if (parts.length > 2) {
    candidates.add(`${parts[2]}, ${parts[1]}, ${parts[0]}, KR`);
  }

  for (const candidate of candidates) {
    const response = await httpClient.get<GeocodeLocation[]>(
      "/geo/1.0/direct",
      {
        params: {
          q: candidate,
          limit,
        },
      },
    );
    if (response.data.length > 0) {
      return response.data;
    }
  }

  return [];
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
