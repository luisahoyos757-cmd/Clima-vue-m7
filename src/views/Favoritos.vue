<template>
  <main class="favoritos">
    <h1>⭐ Mis lugares favoritos</h1>

    <p v-if="!favoritos.length">
      No tienes lugares favoritos registrados.
    </p>

    <ul v-else>
      <li v-for="(lugar, index) in favoritos" :key="index">
        {{ lugar }}
      </li>
    </ul>
  </main>
</template>

<script>
export default {
  name: "Favoritos",

  computed: {
    favoritos() {
      return this.$store.getters.usuarioActual?.favoritos || [];
    },
  },
};
</script>

<style scoped>
.favoritos {
  max-width: 800px;
  margin: auto;
  padding: 30px;
}

h1 {
  color: #023e8a;
  margin-bottom: 20px;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  background: white;
  margin-bottom: 12px;
  padding: 16px;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,.1);
  font-size: 18px;
}
</style>