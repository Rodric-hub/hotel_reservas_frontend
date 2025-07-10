<template>
  <v-dialog v-model="dialog" max-width="600px" persistent>
    <v-card>
      <v-card-title class="text-h6 font-semibold text-indigo-700">
        Nueva Reservación
      </v-card-title>

      <v-card-text>
        <v-form ref="form" @submit.prevent="submitReservation">
          <v-select
            v-model="formData.roomId"
            :items="rooms"
            item-title="code"
            item-value="_id"
            label="Habitación"
            required
          />

          <!-- <v-select
            v-model="formData.customerID"
            :items="customers"
            item-title="name"
            item-value="_id"
            label="Cliente"
            required
          /> -->

          <v-text-field
            v-model="formData.checkInDate"
            label="Fecha de entrada"
            type="date"
            required
          />

          <v-text-field
            v-model="formData.checkOutDate"
            label="Fecha de salida"
            type="date"
            required
          />

          <v-text-field
            :model-value="calculatedPrice"
            label="Precio"
            type="number"
            readonly
            variant="outlined"
          />
        </v-form>
      </v-card-text>

      <v-card-actions>
        <v-spacer />
        <v-btn color="grey" text @click="dialog = false">Cancelar</v-btn>
        <v-btn color="indigo" @click="submitReservation">Guardar</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { ref, onMounted, computed, defineProps, defineEmits } from 'vue';
import { createReservation } from '@/api/BookService';
import { getRooms } from '@/api/RoomService';
import { getCustomers } from '@/api/CustomerService';
import Swal from 'sweetalert2';
import store from '@/store';

const props = defineProps({
  dialog: Boolean
});
const emit = defineEmits(['update:dialog']);

const dialog = computed({
  get: () => props.dialog,
  set: (value) => emit('update:dialog', value)
});


const formData = ref({
  roomId: '',
  // customerID: '',
  checkInDate: '',
  checkOutDate: '',
  price: ''
});

const rooms = ref([]);
const customers = ref([]);

const fetchData = async () => {
  const [roomRes, customerRes] = await Promise.all([
    getRooms(store.state.token),
    getCustomers(store.state.token)
  ]);

  rooms.value = roomRes.data;
  customers.value = customerRes.data;
};

const submitReservation = async () => {
  try {
    const payload = {
      ...formData.value,
      price: calculatedPrice.value
    };

    await createReservation(store.state.token, payload);
    Swal.fire('Éxito', 'Reservación creada correctamente', 'success');
    fetchData();
    dialog.value = false;
  } catch (error) {
    console.error(error);
    Swal.fire('Error', 'No se pudo crear la reservación', 'error');
  }
};

const calculatedPrice = computed(() => {
  const room = rooms.value.find(r => r._id === formData.value.roomId);
  const checkIn = new Date(formData.value.checkInDate);
  const checkOut = new Date(formData.value.checkOutDate);

  if (!room || isNaN(checkIn) || isNaN(checkOut) || checkOut <= checkIn) {
    return 0;
  }

  const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
  return nights * room.price;
});

onMounted(fetchData);
</script>