<template>
  <div class="container">
    <h1>🌤️ App de Clima</h1>

    <input type="text" v-model="busqueda" placeholder="Buscar ciudad..." />
    <div class="configuracion">
      <label for="unidad">Unidad de temperatura:</label>

      <select id="unidad" v-model="unidad">
        <option value="C">Celsius (°C)</option>
        <option value="F">Fahrenheit (°F)</option>
      </select>
    </div>
    <LugarCard v-for="lugar in lugaresFiltrados" :key="lugar.id" :lugar="lugar" :unidad="unidad" />
    <p v-if="cargando">Cargando clima...</p>

    <div v-else class="lugares">
      <LugarCard v-for="lugar in lugaresFiltrados" :key="lugar.id" :lugar="lugar" />
    </div>

    <p v-if="!cargando && lugaresFiltrados.length === 0">
      No se encontraron lugares.
    </p>
  </div>
</template>

<script>
import LugarCard from "../components/LugarCard.vue";
import { ciudadesBase } from "../data/lugares";
import { ApiClima } from "../services/apiClima";

export default {
  name: "Home",

  components: {
    LugarCard,
  },

  data() {
    return {
      busqueda: "",
      lugares: [],
      api: new ApiClima(),
      cargando: true,
      unidad: "C",
    };
  },

  computed: {
    lugaresFiltrados() {
      return this.lugares.filter((lugar) =>
        lugar.nombre.toLowerCase().includes(this.busqueda.toLowerCase())
      );
    },
  },

  async mounted() {
    await this.cargarCiudades();
  },

  methods: {
    async cargarCiudades() {
      this.cargando = true;

      try {
        const datos = await Promise.all(
          ciudadesBase.map((ciudad) => this.api.obtenerClimaCiudad(ciudad))
        );

        this.lugares = datos;
      } catch (error) {
        console.error(error);
      } finally {
        this.cargando = false;
      }
    },
  },
};
</script>

<style scoped>
.container {
  max-width: 1100px;
  margin: auto;
  padding: 20px;
}

input {
  width: 100%;
  padding: 10px;
  margin: 20px 0;
  font-size: 16px;
}

.lugares {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
}
</style>