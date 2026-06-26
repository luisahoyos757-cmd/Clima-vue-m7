<template>
  <header class="navbar">
    <nav class="menu">
      <RouterLink to="/">Inicio</RouterLink>

      <RouterLink v-if="isAuthenticated" to="/favoritos">
        Favoritos
      </RouterLink>

      <RouterLink v-if="isAuthenticated" to="/preferencias">
        Preferencias
      </RouterLink>
    </nav>

    <div class="usuario">
<RouterLink v-if="!isAuthenticated && $route.path !== '/login'" to="/login">
  Iniciar sesión
</RouterLink>

<RouterLink v-if="!isAuthenticated && $route.path !== '/registro'" to="/registro">
  Registrarse
</RouterLink>

      <template v-if="isAuthenticated">
        <span class="nombre-usuario">
        👤 {{ usuario.nombre }}
            </span>

        <button @click="cerrarSesion">
          Cerrar sesión
        </button>
      </template>
    </div>
  </header>
</template>

<script>
export default {
  computed: {
    usuario() {
      return this.$store.getters.usuarioActual;
    },

    isAuthenticated() {
      return this.$store.getters.isAuthenticated;
    },
  },

  methods: {
    cerrarSesion() {
      this.$store.dispatch("logout");
      this.$router.push("/login");
    },
  },
};
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #023e8a;
  padding: 14px 24px;
  margin-bottom: 25px;
}

.nombre-usuario {
    color: white;
    font-weight: bold;
}

.menu,
.usuario {
  display: flex;
  align-items: center;
  gap: 18px;
}

.menu a,
.usuario a {
  color: white;
  text-decoration: none;
  font-weight: 600;
}

.menu a:hover,
.usuario a:hover {
  text-decoration: underline;
}

button {
  border: none;
  background: #0077b6;
  color: white;
  padding: 8px 14px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
}

button:hover {
  background: #0096c7;
}

@media (max-width: 768px) {
  .navbar {
    flex-direction: column;
    gap: 15px;
    text-align: center;
  }

  .menu,
  .usuario {
    flex-wrap: wrap;
    justify-content: center;
  }
}
</style>