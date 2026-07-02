<template>
  <div class="container">
    <router-link class="volver" to="/">⬅ Volver al inicio</router-link>

    <p v-if="cargando">Cargando información...</p>
    <p v-if="error" class="mensaje-error">
      {{ error }}
    </p>

    <div v-else-if="lugar">
      <section class="hero">
        <h1>{{ lugar.nombre }}</h1>
        <p>🌡️ {{ lugar.climaActual.temperature }} °C</p>
        <p>💨 Viento: {{ lugar.climaActual.windspeed }} km/h</p>
      </section>

      <h2>Estadísticas de la semana</h2>

      <div v-if="estadisticas" class="estadisticas">
        <div class="stat-card">
          <span>🔥</span>
          <strong>{{ estadisticas.maxima }} °C</strong>
          <p>Máxima</p>
        </div>

        <div class="stat-card">
          <span>❄️</span>
          <strong>{{ estadisticas.minima }} °C</strong>
          <p>Mínima</p>
        </div>

        <div class="stat-card">
          <span>📊</span>
          <strong>{{ estadisticas.promedio }} °C</strong>
          <p>Promedio</p>
        </div>

        <div class="stat-card">
          <span>☀️</span>
          <strong>{{ estadisticas.diasCalurosos }}</strong>
          <p>Días calurosos</p>
        </div>

        <div class="stat-card">
          <span>⛅</span>
          <strong>{{ estadisticas.diasTemplados }}</strong>
          <p>Días templados</p>
        </div>

        <div class="stat-card">
          <span>🌧️</span>
          <strong>{{ estadisticas.diasFrios }}</strong>
          <p>Días fríos</p>
        </div>

      </div>

      <div class="alerta" v-if="alerta">
        {{ alerta }}
      </div>

      <h2>Pronóstico</h2>

      <div class="pronostico">
        <div v-for="(fecha, index) in lugar.pronostico.time" :key="fecha" class="dia-card">
          <h3>{{ fecha }}</h3>
          <p>⬆ Máx: {{ lugar.pronostico.temperature_2m_max[index] }} °C</p>
          <p>⬇ Mín: {{ lugar.pronostico.temperature_2m_min[index] }} °C</p>
        </div>
      </div>
    </div>

    <p v-else>No se encontró el lugar.</p>
  </div>
</template>

<script>
import { calcularEstadisticas, generarAlerta } from "../utilidades/clima";

export default {
  name: "LugarDetalle",

  computed: {
    lugar() {
      return this.$store.getters.lugarSeleccionado;
    },

    cargando() {
      return this.$store.getters.cargando;
    },

    error() {
      return this.$store.getters.error;
    },

    estadisticas() {
      if (!this.lugar) return null;
      return calcularEstadisticas(this.lugar.pronostico);
    },

    alerta() {
      if (!this.lugar) return "";
      return generarAlerta(this.lugar.pronostico);
    },
  },

  async mounted() {
    await this.$store.dispatch(
      "cargarLugarSeleccionado",
      this.$route.params.id
    );
  },
};
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: auto;
  padding: 24px 18px;
  text-align: center;
}

.volver {
  display: inline-block;
  margin-bottom: 20px;
  color: #0077b6;
  font-weight: bold;
  text-decoration: none;
}

.hero {
  background: linear-gradient(135deg, #caf0f8, #ffffff);
  padding: 30px;
  border-radius: 20px;
  margin-bottom: 30px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
}

.hero h1 {
  font-size: 42px;
  color: #023e8a;
  margin-bottom: 10px;
}

.hero p {
  font-size: 20px;
  margin: 8px 0;
}

.estadisticas {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 20px;
  margin: 20px 0 35px;
  padding: 16px;
}

.stat-card,
.dia-card {
  background: white;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.12);
}

.stat-card span {
  font-size: 32px;
}

.stat-card strong {
  display: block;
  font-size: 26px;
  color: #0077b6;
  margin: 10px 0;
}

.stat-card p,
.dia-card p {
  color: #555;
}

.pronostico {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 18px;
  margin-top: 20px;
}

.dia-card h3 {
  color: #023e8a;
  font-size: 16px;
}

.footer {
  margin-top: 28px;
  padding: 16px;
  color: #5f6b75;
  font-size: 14px;
}

.alerta {
  margin-top: 25px;
  padding: 18px;
  border-radius: 12px;
  background: #fff8e1;
  border-left: 6px solid #f59e0b;
  font-weight: 600;
  color: #92400e;
}
</style>