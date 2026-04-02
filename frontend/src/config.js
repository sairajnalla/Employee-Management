const rawApiUrl = import.meta.env.VITE_API_URL?.trim();

export const API_BASE_URL = rawApiUrl
  ? rawApiUrl.replace(/\/+$/, '')
  : 'http://localhost:8080';

export const apiUrl = (path) => `${API_BASE_URL}${path}`;
