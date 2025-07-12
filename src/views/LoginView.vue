<template>
  <div class="flex w-full h-screen overflow-y-hidden">
    <div class="left">
      <div class="text-indigo font-bold text-center text-xl pb-4">HOTEL CIELO</div>

      <img :src="LogoHotel" class="animation a6 pb-5" style="margin: 0 auto 10px;width: 150px">
      
      <div class="flex justify-center">
        <form id="login-form" @submit.prevent="validateCredential"
          class="w-full flex flex-col justify-center text-center">

          <span class="text-gray-600 pb-1 label text-start">Usuario</span>
          <v-text-field color="indigo" density="compact" placeholder="Ingrese su usuario"
            prepend-inner-icon="mdi mdi-account" variant="outlined" v-model="username"></v-text-field>

          <div class="flex justify-between">
            <span class="text-gray-600 pb-1 label">Contraseña</span>
          </div>
          <v-text-field color="indigo" :append-inner-icon="visible ? 'mdi-eye-off' : 'mdi-eye'"
            :type="visible ? 'text' : 'password'" density="compact" placeholder="Ingrese su contraseña"
            prepend-inner-icon="mdi-lock-outline" variant="outlined" @click:append-inner="visible = !visible"
            v-model="password"></v-text-field>

          <div>
            <v-col cols="auto">
              <v-btn size="large" color="indigo"  type="submit">Ingresar</v-btn>
            </v-col>
          </div>
        </form>
      </div>
    </div>
    <div id="right"></div>
  </div>
</template>

<script>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { login } from '@/api/LoginService';
import store from '@/store';
import Swal from 'sweetalert2';

export default {
  setup() {
    const username = ref('');
    const password = ref('');
    const router = useRouter();

    const validateCredential = async () => {
      if (username.value === '' || password.value === '') {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Por favor, complete todos los campos.'
        });
        return;
      }

      try {
        const response = await login(username.value, password.value);
        
        // Agregar logging para debugging
        console.log('Response completa:', response);
        console.log('Response data:', response.data);
        console.log('Response status:', response.status);
        
        if (response && response.data) {
          store.commit('setToken', response.data.token);
          store.commit('setIsAuthenticated', true);
          store.commit('setRole', response.data.user.role);

          // Redirigir según el rol
          const role = response.data.user.role;

          if (role === 'ADMIN') {
            router.push({ path: '/admin/dashboard' });
          } else if (role === 'CUSTOMER') {
            router.push({ path: '/customer/books' });
          }

        } else {
          console.error('Respuesta inválida:', response);
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Respuesta del servidor inválida'
          });
        }

      } catch (error) {
        console.error('Error completo:', error);
        console.error('Error response:', error.response);
        
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: error.response ? error.response.data.message : 'Error de conexión'
        });
      }
    };

    return {
      validateCredential,
      username,
      password,
    }
  },
  data: () => ({
    visible: false,
    LogoHotel: require('@/assets/login/logo-fondo.jpeg'),
  })
}
</script>

<style scoped>
.left {
  font-family: 'Poppins', sans-serif;
  overflow: hidden;
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
  justify-content: center;
  -webkit-animation-name: left;
  animation-name: left;
  -webkit-animation-duration: .8s;
  animation-duration: .8s;
  -webkit-animation-fill-mode: both;
  animation-fill-mode: both;
  -webkit-animation-delay: .5s;
  animation-delay: .5s;
}

#right {
  width: 100%;
  margin: 0;
  flex: 1;
  background-color: rgba(72, 128, 150, 0.418);
  transition: 1s;
  background-image: url('../assets/login/fondo_login.jpeg');
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  background-position: center center;
}

#right:before {
  content: '';
  position: fixed;
  width: 100vw;
  height: 100vh;
  top: 0;
  /* background: rgba(38, 116, 212, 0.6); */
}

.header>h2 {
  margin: 0;
  color: #535699;
  text-align: center;
}

.header>p {
  margin-top: 10px;
  font-weight: normal;
  font-size: 12px;
  color: rgba(0, 0, 0, 0.4);
  line-height: 1.5;
  text-align: justify;
}


.animation {
  -webkit-animation-name: fadeInUp;
  animation-name: fadeInUp;
  -webkit-animation-duration: 1s;
  animation-duration: 1s;
  -webkit-animation-fill-mode: both;
  animation-fill-mode: both;
}

.a6 {
  -webkit-animation-delay: 1.8s;
  animation-delay: 1.3s;
}

@-webkit-keyframes fadeInUp {
  from {
    opacity: 0;
    -webkit-transform: translate3d(0, 30%, 0);
    transform: translate3d(0, 30%, 0);
  }

  to {
    opacity: 1;
    -webkit-transform: translate3d(0, 0, 0);
    transform: translate3d(0, 0, 0);
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    -webkit-transform: translate3d(0, 30%, 0);
    transform: translate3d(0, 30%, 0);
  }

  to {
    opacity: 1;
    -webkit-transform: translate3d(0, 0, 0);
    transform: translate3d(0, 0, 0);
  }
}

@-webkit-keyframes left {
  0% {
    opacity: 0;
    width: 0;
  }

  100% {
    opacity: 1;
    padding: 20px 40px;
    width: 500px;
  }
}

@keyframes left {
  0% {
    opacity: 0;
    width: 0;
  }

  100% {
    opacity: 1;
    padding: 20px 40px;
    width: 400px;
  }
}
</style>