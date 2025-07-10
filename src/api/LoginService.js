import axiosInstance from '@/config/http.config';

export function login(username, password) {
  return axiosInstance.post('/auth/login', {
    username,
    password
  });
}