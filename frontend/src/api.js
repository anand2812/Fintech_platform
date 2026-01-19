import axios from 'axios';

const api = axios.create({
    baseURL: '/api', // Proxied by Vite or Nginx
});

export default api;
