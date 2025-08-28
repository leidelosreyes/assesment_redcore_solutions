import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue'
import UserView from '../Views/UserView.vue'
import RoleView from '../Views/RoleView.vue'
import RoleForm from '../Views/RoleformView.vue'
import UserForm from '../Views/UserFormView.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: LoginView
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: DashboardView
    },
    { path: '/user', name: 'user', component: UserView },
    { path: '/role', name: 'role', component: RoleView },
    { path: '/role/create', component: RoleForm },
    { path: '/role/edit/:id', component: RoleForm },
    { path: '/user/create', component: UserForm },
    { path: '/user/edit/:id', component: UserForm },
  ],
})

export default router
