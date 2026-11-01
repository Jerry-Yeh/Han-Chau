import axios, { InternalAxiosRequestConfig } from 'axios';
import qs from 'qs';
import { onAuthStateChanged } from 'firebase/auth';

import FirebaseService from './firebase';

const auth = FirebaseService.auth;

const authReady = new Promise<void>((resolve) => {
  const unsubscribe = onAuthStateChanged(auth, () => {
    unsubscribe();
    resolve();
  });
});

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  paramsSerializer: { serialize: (params) => qs.stringify(params, { arrayFormat: 'repeat' }) },
});

api.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    await authReady;
    const user = auth.currentUser;

    if (user) {
      const token = await user.getIdToken();
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export default api;
