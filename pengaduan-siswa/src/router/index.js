import { createRouter, createWebHistory } from "vue-router";

import LoginView from "@/views/LoginView.vue";
import FormAspirasi from "@/views/FormAspirasi.vue";
import DashboardAdmin from "@/views/DashboardAdmin.vue";

const routes = [
  {
    path: "/",
    name: "login",
    component: LoginView
  },
  {
    path: "/user",
    name: "user-dashboard",
    component: FormAspirasi
  },
  {
    path: "/admin",
    name: "admin-dashboard",
    component: DashboardAdmin
  },
  {
    path: "/form",
    name: "form",
    component: FormAspirasi
  },
  {
    path: "/daftar",
    name: "daftar",
    component: DashboardAdmin
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
