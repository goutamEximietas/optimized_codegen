// errorHandler.ts
// Utility to handle API errors consistently

import axios, { AxiosError } from 'axios';

export function handleApiError(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError;
    if (axiosError.response) {
      // Server responded with a status code outside 2xx
      switch (axiosError.response.status) {
        case 400:
          return 'Bad request. Please check your input.';
        case 401:
          return 'Unauthorized. Please login again.';
        case 403:
          return 'Forbidden. You do not have permission.';
        case 404:
          return 'Resource not found.';
        case 429:
          return 'Too many requests. Please slow down.';
        case 500:
          return 'Server error. Please try again later.';
        default:
          return `Unexpected error: ${axiosError.response.statusText}`;
      }
    } else if (axiosError.request) {
      // Request was made but no response received
      return 'No response from server. Check your network connection.';
    } else {
      // Something happened setting up the request
      return `Request error: ${axiosError.message}`;
    }
  }
  return 'An unknown error occurred.';
}
