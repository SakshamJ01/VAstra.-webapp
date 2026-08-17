import axios from 'axios';
import type { Product, ProductFiltersState, ProductSortOption } from '../types/product';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

// Attach JWT token from localStorage if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('vastra_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const productApi = {
  getProducts: async (filters?: ProductFiltersState, sort?: ProductSortOption): Promise<Product[]> => {
    const params: any = {};
    if (filters) {
      if (filters.category && filters.category !== 'all') params.category = filters.category;
      if (filters.query) params.query = filters.query;
      if (filters.maxPrice) params.maxPrice = filters.maxPrice;
      if (filters.sizes && filters.sizes.length > 0) params.sizes = filters.sizes.join(',');
      if (filters.colors && filters.colors.length > 0) params.colors = filters.colors.join(',');
    }
    if (sort) {
      params.sort = sort;
    }
    const response = await api.get<Product[]>('/products', { params });
    return response.data;
  },

  getProductBySlug: async (slug: string): Promise<Product> => {
    const response = await api.get<Product>(`/products/slug/${slug}`);
    return response.data;
  },

  getProductById: async (id: string): Promise<Product> => {
    const response = await api.get<Product>(`/products/${id}`);
    return response.data;
  },

  createProduct: async (productData: Partial<Product>): Promise<Product> => {
    const response = await api.post<Product>('/products', productData);
    return response.data;
  },

  updateProduct: async (id: string, productData: Partial<Product>): Promise<Product> => {
    const response = await api.put<Product>(`/products/${id}`, productData);
    return response.data;
  },

  deleteProduct: async (id: string): Promise<void> => {
    await api.delete(`/products/${id}`);
  },
};
