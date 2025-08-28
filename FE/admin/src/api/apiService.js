import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Thêm các hàm gọi API ở đây
export const getProducts = () => api.get('/products');
export const createProduct = (formData) => api.post('/products', formData);
export const updateProduct = (id, formData) => api.put(`/products/${id}`, formData);
export const deleteProduct = (id) => api.delete(`/products/${id}`);

export const getPosts = () => api.get('/posts');
export const createPost = (formData) => api.post('/posts', formData);
export const updatePost = (id, formData) => api.put(`/posts/${id}`, formData);
export const deletePost = (id) => api.delete(`/posts/${id}`);

// ... Thêm các hàm cho các phần khác (clients, certifications, etc.)

export default api;