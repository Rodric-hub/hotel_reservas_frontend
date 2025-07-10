import axiosInstance from '@/config/http.config';

export function getCustomers() {
  return axiosInstance.get('/customer/all');
}