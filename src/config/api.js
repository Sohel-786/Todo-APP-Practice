import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// // Request interceptor
// apiClient.interceptors.request.use(
//   (config) => {
//     // You can add auth tokens, logging, etc. here
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// // Response interceptor
// apiClient.interceptors.response.use(
//   (response) => {
//     return response;
//   },
//   (error) => {
//     // Handle common errors here (401, 403, 500, etc.)
//     if (error.response) {
//       // Server responded with error
//       console.error('API Error:', error.response.status, error.response.data);
//     } else if (error.request) {
//       // Request made but no response
//       console.error('Network Error:', error.request);
//     } else {
//       // Something else happened
//       console.error('Error:', error.message);
//     }
//     return Promise.reject(error);
//   }
// );

export default apiClient;

