import axiosInstance from '@/config/http.config';

export function getRooms(token) {
  return axiosInstance.get('/room/all', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}
