<template>
  <div class="p-6 bg-gray-50 min-h-screen">
    <h1 class="text-3xl font-bold text-indigo-600 mb-6">📊 Dashboard Administrador</h1>

    <!-- Tarjetas resumen -->
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <div
        v-for="(card, index) in cards"
        :key="index"
        class="bg-white p-4 rounded-lg shadow border-t-4"
        :class="card.border"
      >
        <div class="text-gray-700 text-sm font-medium mb-1">{{ card.label }}</div>
        <div class="text-2xl font-bold text-indigo-700">{{ card.value }}</div>
      </div>
    </div>

    <!-- Ganancias totales -->
    <div class="mb-10">
      <div class="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
        <p class="text-gray-700 text-sm font-medium">Ganancias Totales</p>
        <p class="text-3xl font-bold text-green-600">S/. {{ earnings }}</p>
      </div>
    </div>

    <!-- Últimas reservaciones -->
    <div class="overflow-x-auto rounded-lg shadow-lg bg-white mb-10">
      <table class="min-w-full text-sm text-left text-gray-700">
        <thead class="bg-indigo-100 text-indigo-700 uppercase text-xs font-semibold">
          <tr>
            <th class="py-3 px-4 border-b">#</th>
            <th class="py-3 px-4 border-b">Cliente</th>
            <th class="py-3 px-4 border-b">Habitación</th>
            <th class="py-3 px-4 border-b">Estado</th>
            <th class="py-3 px-4 border-b">Entrada</th>
            <th class="py-3 px-4 border-b">Salida</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(book, index) in latestBookings"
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
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Gráfico de barras personalizado -->
    <div class="bg-white p-6 rounded-lg shadow">
      <h2 class="text-lg font-bold text-indigo-700 mb-4">📈 Ingresos Mensuales</h2>
      <div class="space-y-2">
        <div
          v-for="(item, index) in monthlyEarnings"
          :key="index"
          class="flex items-center gap-4"
        >
          <span class="w-20 text-sm text-gray-600">{{ item.month }}</span>
          <div class="flex-1 bg-indigo-100 rounded h-4 overflow-hidden">
            <div
              class="bg-indigo-600 h-full"
              :style="{ width: (item.total / maxEarning * 100) + '%' }"
            ></div>
          </div>
          <span class="w-16 text-sm text-gray-700 text-right">S/. {{ item.total }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { getDashboardSummary, getMonthlyEarnings } from '@/api/DashboardService';
import { getBooks } from '@/api/BookService';
import store from '@/store';

const cards = ref([]);
const latestBookings = ref([]);
const earnings = ref(0);
const monthlyEarnings = ref([]);
const maxEarning = ref(1);

const formatDate = (d) => new Date(d).toLocaleDateString();

onMounted(async () => {
  const token = store.state.token;
  const { data: summary } = await getDashboardSummary(token);
  const { data: monthly } = await getMonthlyEarnings(token);
  console.log('📊 monthly earnings:', monthly);
  const { data: booksData } = await getBooks(token);

  cards.value = [
    { label: 'Clientes', value: summary.customers, border: 'border-indigo-500' },
    { label: 'Habitaciones', value: summary.rooms, border: 'border-green-500' },
    { label: 'Reservaciones', value: summary.bookings, border: 'border-yellow-500' },
    { label: 'Pagos Completados', value: summary.payments, border: 'border-purple-500' },
  ];

  latestBookings.value = booksData.slice(-5).reverse();
  monthlyEarnings.value = monthly;
  earnings.value = Array.isArray(monthly)
    ? monthly.reduce((sum, item) => sum + (item.total || 0), 0)
    : 0;

  maxEarning.value = Math.max(...monthly.map((m) => m.total || 0), 1);
});
</script>