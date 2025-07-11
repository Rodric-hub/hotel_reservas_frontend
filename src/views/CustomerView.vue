<template>
  <div class="p-6 bg-gray-50 min-h-screen">
    <h1 class="text-3xl font-bold text-indigo-600 mb-6">👤 Gestión de Clientes</h1>

    <div class="overflow-x-auto bg-white rounded-lg shadow-md">
      <table class="min-w-full text-sm text-left text-gray-700">
        <thead class="bg-indigo-100 text-indigo-700 uppercase text-xs font-semibold">
          <tr>
            <th class="py-3 px-4 border-b">Nombre</th>
            <th class="py-3 px-4 border-b">Apellidos</th>
            <th class="py-3 px-4 border-b">DNI</th>
            <th class="py-3 px-4 border-b">Email</th>
            <th class="py-3 px-4 border-b">Usuario</th>
            <th class="py-3 px-4 border-b">Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="customer in customers" :key="customer._id" class="hover:bg-indigo-50">
            <td class="py-2 px-4 border-b">{{ customer.name }}</td>
            <td class="py-2 px-4 border-b">{{ customer.lastName }}</td>
            <td class="py-2 px-4 border-b">{{ customer.dni }}</td>
            <td class="py-2 px-4 border-b">{{ customer.email }}</td>
            <td class="py-2 px-4 border-b">{{ customer.userId.username }}</td>
            <td class="py-2 px-4 border-b flex gap-2">
              <v-btn size="small" color="primary" @click="openEditModal(customer)">Editar</v-btn>
              <v-btn size="small" color="error" @click="confirmDelete(customer._id)">Eliminar</v-btn>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal de edición -->
    <v-dialog v-model="editModal" max-width="500px">
      <v-card>
        <v-card-title class="text-lg font-bold">Editar Cliente</v-card-title>
        <v-card-text>
          <v-text-field label="Nombre" v-model="form.name" />
          <v-text-field label="Apellido" v-model="form.lastName" />
          <v-text-field label="DNI" v-model="form.dni" />
          <v-text-field label="Email" v-model="form.email" />
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn text @click="editModal = false">Cancelar</v-btn>
          <v-btn color="primary" @click="saveChanges">Guardar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import Swal from 'sweetalert2';
import { getCustomers, updateCustomer, deleteCustomer } from '@/api/CustomerService';
import store from '@/store';

const token = store.state.token;
const customers = ref([]);
const editModal = ref(false);
const selectedId = ref(null);

const form = ref({
  name: '',
  lastName: '',
  dni: '',
  email: ''
});

const fetchCustomers = async () => {
  try {
    const res = await getCustomers();
    customers.value = res.data;
  } catch (err) {
    console.error(err);
    Swal.fire('Error', 'No se pudieron cargar los clientes', 'error');
  }
};

const openEditModal = (customer) => {
  selectedId.value = customer._id;
  form.value = {
    name: customer.name,
    lastName: customer.lastName,
    dni: customer.dni,
    email: customer.email,
  };
  editModal.value = true;
};

const saveChanges = async () => {
  try {
    await updateCustomer(token, selectedId.value, form.value);
    Swal.fire('Actualizado', 'Cliente actualizado correctamente', 'success');
    editModal.value = false;
    fetchCustomers();
  } catch (err) {
    console.error(err);
    Swal.fire('Error', 'No se pudo actualizar el cliente', 'error');
  }
};

const confirmDelete = async (id) => {
  const result = await Swal.fire({
    title: '¿Eliminar cliente?',
    text: 'Esta acción no se puede deshacer.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Sí, eliminar',
    cancelButtonText: 'Cancelar'
  });

  if (result.isConfirmed) {
    try {
      await deleteCustomer(token, id);
      Swal.fire('Eliminado', 'El cliente ha sido eliminado', 'success');
      fetchCustomers();
    } catch (err) {
      console.error(err);
      Swal.fire('Error', 'No se pudo eliminar el cliente', 'error');
    }
  }
};

onMounted(fetchCustomers);
</script>