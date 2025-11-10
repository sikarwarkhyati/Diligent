import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

export const fetchProducts = async (params = {}) => {
  const response = await apiClient.get('/products', { params });
  return response.data;
};

export const fetchProductBySlug = async (slugOrId) => {
  const response = await apiClient.get(`/products/${slugOrId}`);
  return response.data;
};

export const fetchCategories = async () => {
  const response = await apiClient.get('/categories');
  return response.data;
};

export default apiClient;
