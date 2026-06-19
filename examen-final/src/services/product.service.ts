import axios from 'axios';
import type { Product, CreateProductDto, ProductFilter } from '@/models/product.model';

const API_URL = 'https://api.escuelajs.co/api/v1/products';

export const productService = {
  getProducts: async (offset: number, limit: number, filters?: ProductFilter): Promise<Product[]> => {
    const params: Record<string, any> = {
      offset,
      limit,
    };

    if (filters) {
      if (filters.title?.trim()) {
        params.title = filters.title.trim();
      }
      if (filters.price_min !== undefined && filters.price_min !== null && !isNaN(filters.price_min)) {
        params.price_min = filters.price_min;
      }
      if (filters.price_max !== undefined && filters.price_max !== null && !isNaN(filters.price_max)) {
        params.price_max = filters.price_max;
      }
    }

    const response = await axios.get<Product[]>(API_URL, { params });
    return response.data;
  },

  createProduct: async (dto: CreateProductDto): Promise<Product> => {
    const response = await axios.post<Product>(API_URL, dto);
    return response.data;
  }
};
