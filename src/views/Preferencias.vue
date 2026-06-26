<template>
  <main class="preferencias">
    <h1>⚙️ Mis preferencias</h1>

    <div class="card">
      <label for="unidad">Unidad de temperatura</label>

      <select
        id="unidad"
        v-model="unidad"
        @change="guardarPreferencia"
      >
        <option value="C">Celsius (°C)</option>
        <option value="F">Fahrenheit (°F)</option>
      </select>

      <p class="mensaje">
        Unidad seleccionada:
        <strong>{{ unidad }}</strong>
      </p>
    </div>
  </main>
</template>

<script>
export default {
  name: "Preferencias",

  data() {
    return {
      unidad: "",
    };
  },

  mounted() {
    this.unidad = this.$store.getters.usuarioActual.preferencias.unidad;
  },

  methods: {
    guardarPreferencia() {
      this.$store.commit("ACTUALIZAR_UNIDAD", this.unidad);
    },
  },
};
</script>

<style scoped>
.preferencias {
  max-width: 700px;
  margin: auto;
  padding: 30px;
}

h1 {
  color: #023e8a;
  margin-bottom: 20px;
}

.card {
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,.1);
}

label {
  display: block;
  margin-bottom: 10px;
  font-weight: bold;
}

select {
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  font-size: 16px;
}

.mensaje {
  margin-top: 20px;
  color: #555;
}
</style>