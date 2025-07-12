<template>
  <div class="p-6 bg-gray-50 min-h-screen">
    <h1 class="text-3xl font-bold text-indigo-600 mb-6">💳 Mis Pagos</h1>

    <!-- Reservaciones pendientes de pago -->
    <div v-if="bookings.length === 0" class="text-gray-600 italic">
      No tienes reservaciones pendientes de pago.
    </div>

    <div
      v-for="book in bookings"
      :key="book._id"
      class="mb-6 p-4 bg-white rounded-lg shadow-md border border-indigo-100"
    >
      <div class="flex justify-between items-center mb-2">
        <div>
          <h2 class="text-xl font-semibold text-indigo-700">
            Habitación {{ book.roomId.code }}
          </h2>
          <p class="text-sm text-gray-600">
            Entrada: {{ formatDate(book.checkInDate) }} | Salida: {{ formatDate(book.checkOutDate) }}
          </p>
        </div>
        <span
          class="text-xs px-2 py-1 rounded-full font-medium"
          :class="{
            'bg-yellow-100 text-yellow-700': book.status === 'pending',
            'bg-green-100 text-green-700': book.status === 'booked',
            'bg-red-100 text-red-700': book.status === 'cancelled'
          }"
        >
          {{ book.status }}
        </span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700">Número de tarjeta</label>
          <input
            type="text"
            v-model="cardData[book._id].cardNumber"
            class="input"
            placeholder="**** **** **** 1234"
            maxlength="16"
            @input="onCardNumberInput(book._id)"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">CVV</label>
          <input
            type="text"
            v-model="cardData[book._id].cvv"
            class="input"
            placeholder="123"
            maxlength="3"
            @input="onCvvInput(book._id)"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Expira</label>
          <input
            type="text"
            v-model="cardData[book._id].expiry"
            class="input"
            placeholder="MM/YY"
            maxlength="5"
            @input="onExpiryInput(book._id)"
          />
        </div>
      </div>

      <div class="text-right mt-4">
        <v-btn color="indigo" @click="pay(book._id)">Pagar</v-btn>
      </div>
    </div>
  </div>
</template>

<script setup>
import { getBooksByCustomer } from '@/api/BookService';
import { createPayment } from '@/api/PaymentService';
import { onMounted, ref } from 'vue';
import Swal from 'sweetalert2';
import store from '@/store';

const token = store.state.token;
const bookings = ref([]);
const cardData = ref({});

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString();
};

onMounted(async () => {
  try {
    const { data } = await getBooksByCustomer(token);
    bookings.value = data.filter(b => b.status === 'pending');
    for (const b of bookings.value) {
      cardData.value[b._id] = { cardNumber: '', cvv: '', expiry: '' };
    }
  } catch (error) {
    console.error('Error cargando reservaciones:', error);
  }
});

const onCardNumberInput = (id) => {
  const raw = cardData.value[id].cardNumber.replace(/\D/g, ''); // solo dígitos
  cardData.value[id].cardNumber = raw.slice(0, 16); // máximo 16
};

const onCvvInput = (id) => {
  const raw = cardData.value[id].cvv.replace(/\D/g, '');
  cardData.value[id].cvv = raw.slice(0, 3);
};

const onExpiryInput = (id) => {
  let raw = cardData.value[id].expiry.replace(/\D/g, '');

  if (raw.length >= 3) {
    raw = raw.slice(0, 4);
    cardData.value[id].expiry = `${raw.slice(0, 2)}/${raw.slice(2)}`;
  } else {
    cardData.value[id].expiry = raw;
  }
};

const pay = async (bookId) => {
  try {
    const { cardNumber } = cardData.value[bookId];

    if (!cardNumber || cardNumber.length < 16) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Número de tarjeta inválido. Debe tener 16 dígitos.',
        confirmButtonText: 'Aceptar'
      });
      return;
    }
    
    if (!cardData.value[bookId].cvv || cardData.value[bookId].cvv.length < 3) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'CVV inválido. Debe tener 3 dígitos.',
        confirmButtonText: 'Aceptar'
      });
      return;
    }

    if (!cardData.value[bookId].expiry || cardData.value[bookId].expiry.length < 5) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Fecha de expiración inválida. Formato MM/YY.',
        confirmButtonText: 'Aceptar'
      });
      return;
    }

    await createPayment(token, { bookId, cardNumber });

    Swal.fire({
      icon: 'success',
      title: 'Pago realizado',
      text: 'Tu reservación ha sido pagada exitosamente.',
      confirmButtonText: 'Aceptar'
    });
    location.reload();
  } catch (error) {
    console.error('Error al realizar pago:', error);
    alert('Hubo un problema al procesar el pago');
  }
};
</script>

<style scoped>
.input {
  display: block;
  margin-top: 4px;
  padding: 8px;
  width: 100%;
  border: 1px solid #ccc;
  margin-bottom: 8px;
  border-radius: 6px;
}
</style>