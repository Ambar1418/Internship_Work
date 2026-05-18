import axios from 'axios';

const api = axios.create({
  baseURL: 'http://127.0.0.1:5000',
  timeout: 10000, // 10-second timeout to prevent infinite loading states on poor networks
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;