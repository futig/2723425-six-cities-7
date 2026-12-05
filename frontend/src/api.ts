import axios, { AxiosError, AxiosInstance, AxiosRequestConfig } from 'axios';
import { toast } from 'react-toastify';

import { Token } from './utils';

const BACKEND_URL = process.env.REACT_APP_API_URL || 'http://localhost:4000';
const REQUEST_TIMEOUT = 10000;

type ApiError = {
  error?: string;
  details?: Array<{
    property: string;
    messages: string[];
  }>;
};

const getErrorMessage = (error: AxiosError<ApiError>): string => {
  const data = error.response?.data;

  if (data?.details?.length) {
    return data.details
      .map(({ property, messages }) => `${property}: ${messages.join(', ')}`)
      .join('; ');
  }

  return data?.error ?? error.message;
};

export const createAPI = (): AxiosInstance => {
  const api = axios.create({
    baseURL: BACKEND_URL,
    timeout: REQUEST_TIMEOUT,
  });

  api.interceptors.request.use(
    (config: AxiosRequestConfig) => {
      const token = Token.get();

      if (token) {
        config.headers = config.headers ?? {};
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    }
  );

  api.interceptors.response.use(
    (response) => response,
    (error: AxiosError<ApiError>) => {
      toast.dismiss();
      toast.warn(getErrorMessage(error));

      return Promise.reject(error);
    }
  );

  return api;
};
