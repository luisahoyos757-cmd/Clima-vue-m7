<template>
  <div class="card-lugar">
    <h2>{{ lugar.nombre }}</h2>

    <p>🌡️ Temperatura:
      {{ temperatura }} °{{ unidad }}
    </p>

    <p>💨 Viento: {{ lugar.climaActual.windspeed }} km/h</p>

    <router-link :to="`/lugar/${lugar.id}`">
      Ver detalle
    </router-link>
  </div>
</template>

<script>
export default {
  name: "LugarCard",
  props: {
    lugar: {
      type: Object,
      required: true,
    },
    unidad: {
      type: String,
      default: "C"
    },
  },

  computed: {
    temperatura() {
      if (this.unidad === "F") {
        return ((this.lugar.climaActual.temperature * 9) / 5 + 32).toFixed(1);
      }

      return this.lugar.climaActual.temperature;
    },
  },
};
</script>

<style scoped>
.card-lugar {
  background: linear-gradient(135deg, #ffffff, #e3f2fd);
  padding: 24px;
  border-radius: 18px;
  margin: 10px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.card-lugar:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.18);
}

.card-lugar h2 {
  margin-top: 0;
  color: #023e8a;
}

.card-lugar p {
  font-size: 16px;
  color: #333;
}

.card-lugar a {
  display: inline-block;
  margin-top: 10px;
  color: white;
  background: #0077b6;
  padding: 10px 14px;
  border-radius: 10px;
  text-decoration: none;
  font-weight: bold;
}

.card-lugar a:hover {
  background: #023e8a;
}
</style>