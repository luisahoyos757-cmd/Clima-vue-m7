import { createRouter, createWebHistory } from "vue-router";
import store from "../store";

import Home from "../views/Home.vue";
import LugarDetalle from "../views/LugarDetalle.vue";
import Login from "../views/Login.vue";
import Registro from "../views/Registro.vue";
import Favoritos from "../views/Favoritos.vue";
import Preferencias from "../views/Preferencias.vue";

const routes = [
  { path: "/", name: "home", component: Home },
  { path: "/lugar/:id", name: "lugar-detalle", component: LugarDetalle },
  { path: "/login", name: "login", component: Login },
  { path: "/registro", name: "registro", component: Registro },
  {
    path: "/favoritos",
    name: "favoritos",
    component: Favoritos,
    meta: { requiresAuth: true },
  },
  {
    path: "/preferencias",
    name: "preferencias",
    component: Preferencias,
    meta: { requiresAuth: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !store.getters.isAuthenticated) {
    next("/login");
  } else {
    next();
  }
});

export default router;