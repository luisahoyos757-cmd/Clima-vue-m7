import { createRouter, createWebHistory } from "vue-router";

import Home from "../views/Home.vue";
import LugarDetalle from "../views/LugarDetalle.vue";

const routes = [
  {
    path: "/",
    name: "home",
    component: Home,
  },
  {
    path: "/lugar/:id",
    name: "lugar-detalle",
    component: LugarDetalle,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;