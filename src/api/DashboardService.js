import axiosInstance from '@/config/http.config';

export function getDashboardSummary(token) {
  return axiosInstance.get('/dashboard/summary', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}

export function getMonthlyEarnings(token) {
  return axiosInstance.get('/dashboard/monthly', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}