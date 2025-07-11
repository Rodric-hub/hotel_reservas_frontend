<template>
  <div class="p-6 bg-gray-50 min-h-screen">
    <h1 class="text-3xl font-bold text-indigo-600 mb-6">📄 Historial de Pagos</h1>

    <div v-if="payments.length === 0" class="text-gray-600 italic">
      No se encontraron pagos registrados.
    </div>

    <div
      v-for="(payment, index) in payments"
      :key="payment._id"
      class="mb-4 p-4 bg-white rounded-lg shadow-md border border-indigo-100"
    >
      <div class="flex justify-between items-center">
        <div>
          <h2 class="text-lg font-semibold text-indigo-700">
            {{ index + 1 }}. Cliente: {{ payment.bookId?.customerId?.name }} {{ payment.bookId?.customerId?.lastName }}
        </h2>
          <p class="text-sm text-gray-600">
            Monto: S/. {{ payment.amount }} | Fecha: {{ formatDate(payment.createdAt) }}
          </p>
          <p class="text-sm text-gray-600">Tarjeta: **** **** **** {{ payment.cardLast4 }}</p>
        </div>
        <div class="flex flex-col items-end gap-2">
          <span
            class="text-xs px-2 py-1 rounded-full font-medium"
            :class="{
              'bg-green-100 text-green-700': payment.status === 'completed',
              'bg-yellow-100 text-yellow-700': payment.status === 'pending',
              'bg-red-100 text-red-700': payment.status === 'refunded'
            }"
          >
            {{ payment.status }}
          </span>
          <v-btn
            color="red"
            variant="outlined"
            size="small"
            @click="refund(payment._id)"
            :disabled="payment.status === 'refunded'"
          >
            Reembolsar
          </v-btn>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { getPayments, refundPayment } from '@/api/PaymentService';
import store from '@/store';
import Swal from 'sweetalert2';

const payments = ref([]);
const token = store.state.token;

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString();
};

onMounted(async () => {
  try {
    const { data } = await getPayments(token);
    payments.value = data;
  } catch (err) {
    console.error('Error cargando pagos:', err);
    Swal.fire('Error', 'No se pudo obtener el historial de pagos', 'error');
  }
});

const refund = async (id) => {
  const confirm = await Swal.fire({
    title: '¿Reembolsar este pago?',
    text: 'Esta acción no se puede deshacer.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Sí, reembolsar',
    cancelButtonText: 'Cancelar'
  });

  if (confirm.isConfirmed) {
    try {
      await refundPayment(token, id);
      Swal.fire('Éxito', 'El pago fue reembolsado correctamente', 'success');
      location.reload();
    } catch (error) {
      console.error('Error al reembolsar:', error);
      Swal.fire('Error', 'Hubo un problema al reembolsar el pago', 'error');
    }
  }
};
</script>