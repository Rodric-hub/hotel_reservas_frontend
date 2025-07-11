import axiosInstance from '@/config/http.config';

export function getCustomers() {
  return axiosInstance.get('/customer/all');
}

export function deleteCustomer(token, id) {
  return axiosInstance.delete(`/customer/delete/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

export function updateCustomer(token, id, customerData) {
  return axiosInstance.put(`/customer/update/${id}`, customerData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}