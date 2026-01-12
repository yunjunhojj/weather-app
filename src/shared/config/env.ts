const owmApiKey = import.meta.env.VITE_OWM_API_KEY

export const env = {
  owmApiKey,
}

export function requireEnv(key: keyof typeof env) {
  const value = env[key]
  if (!value) {
    throw new Error(`Missing environment variable: ${key}`)
  }
  return value
}
