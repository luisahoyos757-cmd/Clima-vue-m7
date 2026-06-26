<template>
  <div class="card-lugar">
    <div class="icono">{{ icono }}</div>

    <h2>{{ lugar.nombre }}</h2>

    <p class="estado">{{ estado }}</p>

    <p class="temperatura">
      {{ temperatura }} °{{ unidad }}
    </p>

    <div class="separador"></div>

    <p class="viento">💨 Viento: {{ lugar.climaActual.windspeed }} km/h</p>

    <router-link :to="`/lugar/${lugar.id}`">
      Ver detalle
    </router-link>
  </div>
</template>

<script>
import { obtenerEstado, obtenerIcono } from "../utilidades/clima";

export default {
  name: "LugarCard",

  props: {
    lugar: {
      type: Object,
      required: true,
    },
    unidad: {
      type: String,
      default: "C",
    },
  },

  computed: {
    temperatura() {
      if (this.unidad === "F") {
        return ((this.lugar.climaActual.temperature * 9) / 5 + 32).toFixed(1);
      }

      return this.lugar.climaActual.temperature;
    },

    estado() {
      return obtenerEstado(this.lugar.climaActual.temperature);
    },

    icono() {
      return obtenerIcono(this.lugar.climaActual.temperature);
    },
  },
};
</script>

<style scoped>
.card-lugar {
  background: linear-gradient(135deg, #ffffff, #e3f2fd);
  padding: 20px;
  border-radius: 18px;
  text-align: center;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.card-lugar:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.18);
}

.icono {
  font-size: 38px;
  margin-bottom: 8px;
}

.card-lugar h2 {
  margin: 0 0 8px;
  color: #023e8a;
  font-size: 20px;
}

.estado {
  color: #555;
  margin-bottom: 8px;
}

.temperatura {
  font-size: 28px;
  font-weight: bold;
  color: #111;
  margin: 10px 0;
}

.separador {
  height: 1px;
  background: #d7e3ea;
  margin: 12px 0;
}

.viento {
  color: #444;
  margin-bottom: 14px;
}

.card-lugar a {
  display: inline-block;
  color: white;
  background: #0077b6;
  padding: 10px 16px;
  border-radius: 10px;
  text-decoration: none;
  font-weight: bold;
}

.card-lugar a:hover {
  background: #023e8a;
}
</style>