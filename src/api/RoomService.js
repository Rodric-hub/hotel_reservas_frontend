import axiosInstance from '@/config/http.config';

//Obtener todas las habitaciones
export function getRooms(token) {
  return axiosInstance.get('/room/all', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}

//Actualizar una habitacion
export function updateRoom(token, roomId, roomData) {
  return axiosInstance.put(`/room/update/${roomId}`, roomData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

//Crear una nueva habitacion
export function createRoom(token, roomData) {
  return axiosInstance.post('/room/add', roomData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

//Eliminar una habitacion
export function deleteRoom(token, roomId) {
  return axiosInstance.delete(`/room/delete/${roomId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}