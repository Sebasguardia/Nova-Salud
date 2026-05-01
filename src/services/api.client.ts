import { apiClient } from '@/libs/axios';
import type { ApiResponse } from '@/types/api.types';

// Cliente API centralizado
export const apiService = {
  // GET request
  get: async <T>(url: string, params?: Record<string, any>): Promise<T> => {
    const response = await apiClient.get<ApiResponse<T>>(url, { params });
    return response.data.data;
  },

  // POST request
  post: async <T>(url: string, data?: any): Promise<T> => {
    const response = await apiClient.post<ApiResponse<T>>(url, data);
    return response.data.data;
  },

  // PUT request
  put: async <T>(url: string, data?: any): Promise<T> => {
    const response = await apiClient.put<ApiResponse<T>>(url, data);
    return response.data.data;
  },

  // PATCH request
  patch: async <T>(url: string, data?: any): Promise<T> => {
    const response = await apiClient.patch<ApiResponse<T>>(url, data);
    return response.data.data;
  },

  // DELETE request
  delete: async <T>(url: string): Promise<T> => {
    const response = await apiClient.delete<ApiResponse<T>>(url);
    return response.data.data;
  },

  // Download file (PDF, CSV, etc.)
  download: async (url: string, params?: Record<string, any>): Promise<Blob> => {
    const response = await apiClient.get(url, {
      params,
      responseType: 'blob',
    });
    return response.data;
  },
};

export { apiClient };
