import axios from 'axios';
import { getApiBaseUrl } from './config';

const api = axios.create({
  baseURL: getApiBaseUrl(),
  timeout: 60000, // Render free tier can take up to ~60s on cold start
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ECONNABORTED') {
      return Promise.reject(
        new Error('Server took too long to respond. The backend may be waking up — please try again.'),
      );
    }

    if (!error.response) {
      return Promise.reject(
        new Error(
          'Cannot reach the server. Check your internet connection or try again in a moment.',
        ),
      );
    }

    const data = error.response.data;
    const message =
      data?.message ||
      data?.error ||
      (typeof data === 'string' ? data : null) ||
      `Request failed (${error.response.status})`;

    return Promise.reject(new Error(message));
  },
);

export default api;
