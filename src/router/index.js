import { createRouter, createWebHistory } from 'vue-router';
import store from '@/store';

const router = createRouter({
  history: createWebHistory(),
  routes: [
  {
    path: '/',
    component: () => import('@/layouts/MasterLayout.vue'),
    meta: { requiresAuth: true, title: "Home" },
    children: [
      {
        name: 'DashboardView',
        path: 'admin/dashboard',
        meta: { title: "Dashboard", roles: ['ADMIN'] },
        component: () => import('@/views/AdminDashboardView.vue'),
      },
      {
        name: 'BookAdminView',
        path: 'admin/books',
        meta: { title: "Mantenimiento de Reservaciones", roles: ['ADMIN'] },
        component: () => import('@/views/BookAdminView.vue'),
      },
      {
        name: 'BookCustomerView',
        path: 'customer/books',
        meta: { title: "Reservaciones", roles: ['CUSTOMER'] },
        component: () => import('@/views/BookCustomerView.vue'),
      },
      {
        name: 'RoomManager',
        path: 'admin/rooms',
        meta: { title: "Gestion de Habitaciones", roles: ['ADMIN'] },
        component: () => import('@/views/RoomView.vue'),
      },
      {
        name: 'CustomerView',
        path: 'admin/customers',
        meta: { title: "Gestion de Clientes", roles: ['ADMIN'] },
        component: () => import('@/views/CustomerView.vue'),
      },
      {
        name: 'CustomerPayments',
        path: 'customer/payments',
        meta: { title: 'Pagos', roles: ['CUSTOMER'] },
        component: () => import('@/views/PaymentView.vue'),
      },
     {
        name: 'AdminPayments',
        path: 'admin/payments',
        meta: { title: 'Historial de Pagos', roles: ['ADMIN'] },
        component: () => import('@/views/AdminPaymentView.vue'),
      }, 
      // Puedes agregar más rutas protegidas aquí
    ]
  },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/LoginView.vue'),
      meta: { title: "Login" }
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/login'
    }
  ]
});

// Middleware de navegación
router.beforeEach((to, from, next) => {
  const isAuthenticated = store.state.isAuthenticated;
  const userRole = store.state.role;

  if (to.path === '/login' && isAuthenticated) {
    return next({ path: '/' });
  }

  if (to.matched.some(record => record.meta.requiresAuth)) {
    if (!isAuthenticated) {
      return next({ path: '/login' });
    }

    const allowedRoles = to.meta.roles;
    if (allowedRoles && !allowedRoles.includes(userRole)) {
      return next({ path: '/' }); // o una vista de acceso denegado
    }
  }

  document.title = to.meta.title || 'Hotel Cielo';
  next();
});

export default router;