// frontend/src/lib/api.ts
import axios from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const authAPI = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const toursAPI = axios.create({
  baseURL: `${BASE_URL}/tours`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Function to set auth token (call this after login)
export const setAuthToken = (token: string | null) => {
  if (token) {
    authAPI.defaults.headers.Authorization = `Bearer ${token}`;
    toursAPI.defaults.headers.Authorization = `Bearer ${token}`;
    
    // Also set it in localStorage for persistence
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
    }
  } else {
    delete authAPI.defaults.headers.Authorization;
    delete toursAPI.defaults.headers.Authorization;
    
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }
  }
};

// Initialize auth token from localStorage if available (only on client side)
if (typeof window !== 'undefined') {
  const token = localStorage.getItem('token');
  if (token) {
    setAuthToken(token);
  }

  // Listen for token updates from login page
  window.addEventListener('authTokenUpdate', (event: any) => {
    const token = event.detail?.token;
    if (token) {
      setAuthToken(token);
    }
  });
}

// Request interceptor to add auth token to all requests
authAPI.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

toursAPI.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);