import axiosInstance from '@/config/http.config';

export function createPayment(token, data) {
  return axiosInstance.post('/payment/pay', data, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}

export function getPayments(token) {
  return axiosInstance.get('/payment/all', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}

export function refundPayment(token, id) {
  return axiosInstance.post(`/payment/${id}/refund`, {}, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}