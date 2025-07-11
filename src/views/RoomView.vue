<template>
  <div class="p-6 bg-gray-50 min-h-screen">
    <h1 class="text-3xl font-bold text-indigo-600 mb-6">🛏️ Habitaciones</h1>

    <div class="mb-4">
      <v-btn color="primary" @click="openCreateModal">
        <v-icon start>mdi-plus</v-icon>
        Nueva Habitación
      </v-btn>
    </div>

    <div class="overflow-x-auto rounded-lg shadow-lg bg-white">
      <table class="min-w-full text-sm text-left text-gray-700">
        <thead class="bg-indigo-100 text-indigo-700 uppercase text-xs font-semibold">
          <tr>
            <th class="py-3 px-4 border-b">Código</th>
            <th class="py-3 px-4 border-b">Categoría</th>
            <th class="py-3 px-4 border-b">Capacidad</th>
            <th class="py-3 px-4 border-b">Precio</th>
            <th class="py-3 px-4 border-b">Estado</th>
            <th class="py-3 px-4 border-b">Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="room in rooms"
            :key="room._id"
            class="hover:bg-indigo-50 transition-colors"
          >
            <td class="py-2 px-4 border-b">{{ room.code }}</td>
            <td class="py-2 px-4 border-b capitalize">{{ room.category }}</td>
            <td class="py-2 px-4 border-b">{{ room.capacity }}</td>
            <td class="py-2 px-4 border-b">S/ {{ room.price }}</td>
            <td
              class="py-2 px-4 border-b capitalize font-semibold"
              :class="{
                'text-green-600': room.status === 'disponible',
                'text-red-500': room.status === 'ocupada',
                'text-yellow-500': room.status === 'limpieza' || room.status === 'mantenimiento'
              }"
            >
              {{ room.status }}
            </td>
            <td class="py-2 px-4 border-b flex gap-2">
              <button class="text-indigo-600 font-medium" @click="openEditModal(room)">
                Editar
              </button>
              <button class="text-red-500 font-medium" @click="confirmDelete(room._id)">
                Eliminar
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal de Crear/Editar -->
    <v-dialog v-model="modalVisible" max-width="500px">
      <v-card>
        <v-card-title class="text-lg font-bold">
          {{ isEditing ? 'Editar Habitación' : 'Nueva Habitación' }}
        </v-card-title>
        <v-card-text>
          <v-text-field label="Código" v-model="roomForm.code" />
          <v-select label="Categoría" v-model="roomForm.category" :items="categories" />
          <v-text-field label="Capacidad" v-model="roomForm.capacity" type="number" />
          <v-text-field label="Precio" v-model="roomForm.price" type="number" />
          <v-select
            label="Estado"
            v-model="roomForm.status"
            :items="statuses"
          />
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn text @click="modalVisible = false">Cancelar</v-btn>
          <v-btn color="primary" @click="saveRoom">Guardar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import Swal from 'sweetalert2';
import { getRooms, updateRoom, createRoom, deleteRoom } from '@/api/RoomService';
import store from '@/store';

const token = store.state.token;
const rooms = ref([]);
const modalVisible = ref(false);
const isEditing = ref(false);
const currentId = ref(null);

const categories = ['suite', 'duplex', 'standard', 'deluxe'];
const statuses = ['disponible', 'ocupada', 'limpieza', 'mantenimiento'];

const roomForm = ref({
  code: '',
  category: '',
  capacity: null,
  price: null,
  status: 'disponible',
});

const fetchRooms = async () => {
  try {
    const res = await getRooms(token);
    rooms.value = res.data;
  } catch (err) {
    console.error(err);
    Swal.fire('Error', 'No se pudo cargar las habitaciones', 'error');
  }
};

const openEditModal = (room) => {
  isEditing.value = true;
  currentId.value = room._id;
  roomForm.value = { ...room };
  modalVisible.value = true;
};

const openCreateModal = () => {
  isEditing.value = false;
  currentId.value = null;
  roomForm.value = {
    code: '',
    category: '',
    capacity: null,
    price: null,
    status: 'disponible',
  };
  modalVisible.value = true;
};

const saveRoom = async () => {
  try {
    if (isEditing.value) {
      await updateRoom(token, currentId.value, roomForm.value);
      Swal.fire('Actualizado', 'Habitación actualizada con éxito', 'success');
    } else {
      await createRoom(token, roomForm.value);
      Swal.fire('Creado', 'Habitación creada correctamente', 'success');
    }
    modalVisible.value = false;
    fetchRooms();
  } catch (err) {
    console.error(err);
    Swal.fire('Error', 'No se pudo guardar la habitación', 'error');
  }
};

const confirmDelete = async (id) => {
  const result = await Swal.fire({
    title: '¿Eliminar habitación?',
    text: 'Esta acción no se puede deshacer.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Sí, eliminar',
    cancelButtonText: 'Cancelar',
  });

  if (result.isConfirmed) {
    try {
      await deleteRoom(token, id);
      Swal.fire('Eliminado', 'La habitación ha sido eliminada', 'success');
      fetchRooms();
    } catch (err) {
      console.error(err);
      Swal.fire('Error', 'No se pudo eliminar la habitación', 'error');
    }
  }
};

onMounted(fetchRooms);
</script>
