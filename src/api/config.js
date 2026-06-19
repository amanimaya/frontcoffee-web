/**
 * API base URL — in dev, Vite proxy forwards /api to the backend (avoids CORS).
 * In production, uses VITE_API_URL from .env.
 */
export function getApiBaseUrl() {
  if (import.meta.env.DEV) {
    return '';
  }
  return import.meta.env.VITE_API_URL || '';
}

export function validateApiConfig() {
  if (!import.meta.env.DEV && !import.meta.env.VITE_API_URL) {
    console.error(
      '[API] VITE_API_URL is not set. Add it to your .env file before building.',
    );
    return false;
  }
  return true;
}
