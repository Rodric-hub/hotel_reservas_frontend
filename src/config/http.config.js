import axios from 'axios';

// Para Vue CLI
const baseURL = process.env.VUE_APP_API_URL || 'http://192.168.18.11:3060/api/v1';

console.log('Base URL loaded:', baseURL); // Para debugging

const axiosInstance = axios.create({
  baseURL: baseURL,
  timeout: 10000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  }
});

axiosInstance.interceptors.response.use(
  response => {
    return response;
  },
  error => {
    if (error.response && error.response.status === 401) {
      localStorage.clear();
      location.reload();
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;