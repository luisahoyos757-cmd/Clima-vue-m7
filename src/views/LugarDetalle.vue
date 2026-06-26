<template>
  <div class="container">
    <router-link to="/">⬅ Volver al inicio</router-link>

    <div v-if="cargando">
      <p>Cargando información...</p>
    </div>

    <div v-else-if="lugar">
      <h1>{{ lugar.nombre }}</h1>

      <p>🌡️ Temperatura actual: {{ lugar.climaActual.temperature }} °C</p>

      <p>💨 Viento: {{ lugar.climaActual.windspeed }} km/h</p>

      <h2>Estadísticas de la semana</h2>

      <div v-if="estadisticas" class="estadisticas">
        <p>🔥 Máxima: {{ estadisticas.maxima }} °C</p>
        <p>❄️ Mínima: {{ estadisticas.minima }} °C</p>
        <p>📊 Promedio: {{ estadisticas.promedio }} °C</p>
      </div>

      <h2>Pronóstico</h2>

      <ul>
        <li v-for="(fecha, index) in lugar.pronostico.time" :key="fecha">
          {{ fecha }}

          - Máx:
          {{ lugar.pronostico.temperature_2m_max[index] }} °C

          - Mín:
          {{ lugar.pronostico.temperature_2m_min[index] }} °C
        </li>
      </ul>
    </div>

    <div v-else>
      <p>No se encontró el lugar.</p>
    </div>
  </div>
</template>

<script>
import { ciudadesBase } from "../data/lugares";
import { ApiClima } from "../services/apiClima";
import { calcularEstadisticas } from "../utilidades/clima";

export default {
  name: "LugarDetalle",

  data() {
    return {
      lugar: null,
      estadisticas: null,
      cargando: true,
      api: new ApiClima(),
    };
  },

  async mounted() {
    await this.cargarLugar();
  },

  methods: {
    async cargarLugar() {
      const id = Number(this.$route.params.id);

      const ciudad = ciudadesBase.find((item) => item.id === id);

      if (!ciudad) {
        this.cargando = false;
        return;
      }

      try {
        this.lugar = await this.api.obtenerClimaCiudad(ciudad);
        this.estadisticas = calcularEstadisticas(this.lugar.pronostico);
      } catch (error) {
        console.error("Error al cargar el detalle:", error);
      } finally {
        this.cargando = false;
      }
    },
  },
};
</script>

<style scoped>
.container {
  max-width: 900px;
  margin: auto;
  padding: 20px;
}

ul {
  padding-left: 20px;
}

li {
  margin-bottom: 8px;
}
</style>