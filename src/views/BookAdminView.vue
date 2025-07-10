<template>
  <div class="p-6 bg-gray-50 min-h-screen">
    <h1 class="text-3xl font-bold text-indigo-600 mb-6">📘 Reservaciones</h1>

    <div class="overflow-x-auto rounded-lg shadow-lg bg-white">
      <table class="min-w-full text-sm text-left text-gray-700">
        <thead class="bg-indigo-100 text-indigo-700 uppercase text-xs font-semibold">
          <tr>
            <th class="py-3 px-4 border-b">#</th>
            <th class="py-3 px-4 border-b">Cliente</th>
            <th class="py-3 px-4 border-b">Habitación</th>
            <th class="py-3 px-4 border-b">Estado</th>
            <th class="py-3 px-4 border-b">Entrada</th>
            <th class="py-3 px-4 border-b">Salida</th>
            <th class="py-3 px-4 border-b">Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(book, index) in books"
            :key="book._id"
            class="hover:bg-indigo-50 transition-colors"
          >
            <td class="py-2 px-4 border-b">{{ index + 1 }}</td>
            <td class="py-2 px-4 border-b font-medium">
              {{ book.customerId.name }} {{ book.customerId.lastName }}
            </td>
            <td class="py-2 px-4 border-b">{{ book.roomId.code }}</td>
            <td
              class="py-2 px-4 border-b capitalize"
              :class="{
                'text-green-600 font-semibold': book.status === 'booked',
                'text-red-500 font-semibold': book.status === 'cancelled',
                'text-yellow-600 font-semibold': book.status === 'pending'
              }"
            >
              {{ book.status }}
            </td>
            <td class="py-2 px-4 border-b">{{ formatDate(book.checkInDate) }}</td>
            <td class="py-2 px-4 border-b">{{ formatDate(book.checkOutDate) }}</td>
            <td class="py-2 px-4 border-b">
              <v-select
                v-if="getAvailableStatuses(book.status).length"
                :items="getAvailableStatuses(book.status)"
                :model-value="book.status"
                label="Cambiar estado"
                density="compact"
                variant="outlined"
                @update:model-value="newStatus => changeStatus(book._id, newStatus)"
                style="max-width: 150px"
              />
              <span v-else class="italic text-gray-400">No editable</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { updateStatus } from '@/api/BookService';
import { getBooks } from '@/api/BookService';
import Swal from 'sweetalert2';
import store from '@/store';
import { ref } from 'vue';

const token = store.state.token;
const books = ref([]);

const getAvailableStatuses = (currentStatus) => {
  switch (currentStatus) {
    case 'pending':
      return ['booked', 'cancelled'];
    case 'booked':
      return ['cancelled'];
    case 'cancelled':
      return []; // no se puede cambiar
    default:
      return [];
  }
};

const fetchBooks = async () => {
  try {
    const response = await getBooks(token);

    console.log('Response completa:', response);

    if (response && response.data) {
      books.value = response.data;
    } else {
      console.error('Respuesta inválida:', response);
    }
  } catch (error) {
    console.error('Error al obtener los libros:', error);
  }
};

const changeStatus = async (id, newStatus) => {
  try {
    await updateStatus(token, id, newStatus);
    Swal.fire({
      icon: 'success',
      title: 'Estado actualizado',
      text: `La reservación fue marcada como "${newStatus}".`
    });
    fetchBooks(); // recarga la lista
  } catch (error) {
    console.error('Error al actualizar estado:', error);
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: 'No se pudo actualizar el estado.'
    });
  }
};

const formatDate = (isoDate) => {
  return new Date(isoDate).toLocaleDateString('es-PE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

fetchBooks();

</script>

<style scoped>
</style>