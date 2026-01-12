export type LatLon = {
  lat: number;
  lon: number;
};

export function buildPlaceId({ lat, lon }: LatLon) {
  const latValue = Number(lat.toFixed(4));
  const lonValue = Number(lon.toFixed(4));
  return `lat:${latValue}|lon:${lonValue}`;
}

export function parsePlaceId(placeId: string): LatLon | null {
  const match = /^lat:(-?\d+(\.\d+)?)\|lon:(-?\d+(\.\d+)?)$/.exec(placeId);
  if (!match) return null;
  const lat = Number(match[1]);
  const lon = Number(match[3]);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  return { lat, lon };
}
