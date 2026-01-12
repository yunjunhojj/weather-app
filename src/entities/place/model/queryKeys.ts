export const geocodeQueryKeys = {
  all: ['geocode'] as const,
  forward: ({ query }: { query: string }) =>
    [...geocodeQueryKeys.all, 'forward', { query }] as const,
  reverse: ({ lat, lon }: { lat: number; lon: number }) =>
    [...geocodeQueryKeys.all, 'reverse', { lat, lon }] as const,
}
