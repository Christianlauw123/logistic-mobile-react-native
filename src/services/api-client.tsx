import axios from 'axios';

const apiClient = axios.create({
  baseURL: process.env.EXPO_PUBLIC_SERVICE_URL, // Your subdomain
  timeout: 10000,
  withCredentials: true, // MANDATORY: Instructs Axios to send/receive cookies
  headers: {
    'Content-Type': 'application/json',
  },
});

type Paginated<T> = {
  data: T[]
  last_page: number
  per_page: number
  total: number
  next_page_url: string | null
  prev_page_url: string | null,
  from: number
}

type ErrorResponse = {
  message: string;
  errors: Record<string, string[]>;
}

export {
    apiClient, ErrorResponse, Paginated
};

