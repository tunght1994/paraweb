import axios from 'axios';

const API_URL = 'http://localhost:5000/api';
export const BASE_URL = 'http://localhost:5000';

const apiService = {
    // Slides
    getSlides: () => axios.get(`${API_URL}/hero-slides`),
    // Recommended Products
    getRecommendedProducts: () => axios.get(`${API_URL}/recommended-products`),
    // Products
    getProducts: () => axios.get(`${API_URL}/products`),
    getProductById: (id) => axios.get(`${API_URL}/products/${id}`),
    // Posts
    getPosts: () => axios.get(`${API_URL}/posts`),
    getPostById: (id) => axios.get(`${API_URL}/posts/${id}`),
    // About Page
    getAboutContent: () => axios.get(`${API_URL}/about`),
    // Contact Form
    sendMessage: (formData) => axios.post(`${API_URL}/messages`, formData),
    // Certifications & Clients (MỚI)
    getCertifications: () => axios.get(`${API_URL}/certifications`),
    getClients: () => axios.get(`${API_URL}/clients`),
};

export default apiService;