import axios from 'axios';

const rawApiUrl = (
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000'
).replace(/\/+$/, '');

export const API_BASE_URL = rawApiUrl.endsWith('/api') ? rawApiUrl : `${rawApiUrl}/api`;

export const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
  headers: {
    Accept: 'application/json',
  },
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const serverMessage =
      error?.response?.data?.message ||
      (Array.isArray(error?.response?.data?.errors) ? error.response.data.errors[0] : null) ||
      error?.message ||
      'Something went wrong. Please try again.';
    return Promise.reject(new Error(serverMessage));
  },
);
