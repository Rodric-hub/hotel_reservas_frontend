import axiosInstance from '@/config/http.config';

export function createReservation(token, data) {
  return axiosInstance.post('/book/add', data, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}

export function getBooks(token) {
  return axiosInstance.get('/book/admin/all', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}

export function getBooksByCustomer(token) {
  return axiosInstance.get('/book/customer/all', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}

export function updateStatus(token, id, status) {
  return axiosInstance.patch(`/book/${id}/status/${status}`, {}, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}