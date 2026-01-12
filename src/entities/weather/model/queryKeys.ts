export type LatLon = {
  lat: number
  lon: number
}

export type DailyWeatherParams = LatLon & {
  date: string
}

export const weatherQueryKeys = {
  all: ['weather'] as const,
  current: ({ lat, lon }: LatLon) =>
    [...weatherQueryKeys.all, 'current', { lat, lon }] as const,
  daily: ({ lat, lon, date }: DailyWeatherParams) =>
    [...weatherQueryKeys.all, 'daily', { lat, lon, date }] as const,
  onecall: ({ lat, lon }: LatLon) =>
    [...weatherQueryKeys.all, 'onecall', { lat, lon }] as const,
}
