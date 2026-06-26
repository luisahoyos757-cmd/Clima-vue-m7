<template>

  <main class="home">
    <header class="titulo">
      <h1>🌤️ App de Clima</h1>
      <p>Consulta el clima actual y el pronóstico de las principales ciudades.</p>
    </header>
    <section class="panel-controles">
      <div class="busqueda">
        <label for="buscar">Buscar</label>

        <input id="buscar" type="text" v-model="busqueda" placeholder="Ingrese una ciudad..." />
      </div>
      <div class="configuracion">
        <label for="unidad">Unidad de temperatura:</label>

        <select id="unidad" v-model="unidad">
          <option value="C">Celsius (°C)</option>
          <option value="F">Fahrenheit (°F)</option>
        </select>
      </div>
    </section>

    <p v-if="cargando">Cargando clima...</p>

    <section v-else class="lugares">
      <LugarCard v-for="lugar in lugaresFiltrados" :key="lugar.id" :lugar="lugar" :unidad="unidad" />
    </section>

    <p v-if="!cargando && lugaresFiltrados.length === 0">
      No se encontraron lugares.
    </p>

    <footer class="footer">
      <p>© 2026 App de Clima creada por Luisa Hoyos | Derechos reservados.</p>
    </footer>
  </main>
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
    };
  },

 computed: {
  lugaresFiltrados() {
    return this.lugares.filter((lugar) =>
      lugar.nombre.toLowerCase().includes(this.busqueda.toLowerCase())
    );
  },

  unidad: {
    get() {
      if (this.$store.getters.isAuthenticated) {
        return this.$store.getters.usuarioActual.preferencias.unidad;
      }

      return "C";
    },

    set(valor) {
      if (this.$store.getters.isAuthenticated) {
        this.$store.commit("ACTUALIZAR_UNIDAD", valor);
      }
    },
  },
},

  async mounted() {
    await this.cargarCiudades();
  },

  methods: {
    async cargarCiudades() {
      this.cargando = true;

      try {
        const datos = [];

        for (const ciudad of ciudadesBase) {
          try {
            const clima = await this.api.obtenerClimaCiudad(ciudad);
            datos.push(clima);
          } catch (error) {
            console.error(`No se pudo cargar ${ciudad.nombre}`, error);
          }
        }

        this.lugares = datos;

      } catch (error) {
        console.error("Error al cargar ciudades:", error);
        this.lugares = [];
      } finally {
        this.cargando = false;
      }
    },
  },
};
</script>

<style scoped>
.titulo h1 {
  color: #023e8a;
  font-size: 44px;
  margin-bottom: 8px;
}

.titulo p {
  color: #5f6b75;
  font-size: 17px;
}

.home {
  max-width: 1250px;
  margin: auto;
  padding: 24px 18px;
  text-align: center;
}

h1 {
  font-size: 48px;
  margin-bottom: 30px;
}

.busqueda {
  display: flex;
  flex-direction: column;
  text-align: left;
}

.busqueda label {
  margin-bottom: 8px;
  font-weight: bold;
  color: #023e8a;
}

.panel-controles {
  background: white;
  padding: 18px 22px;
  border-radius: 18px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  display: grid;
  grid-template-columns: 5fr 2fr;
  column-gap: 35px;
  align-items: end;
  margin-bottom: 24px;
}

input,
select {
  width: 100%;
  padding: 14px 16px;
  border: 1px solid #d0d7de;
  border-radius: 10px;
  font-size: 16px;
  transition: all .2s ease;
}

input:focus,
select:focus {
  outline: none;
  border-color: #0077b6;
  box-shadow: 0 0 0 3px rgba(0, 119, 182, .15);
}

.configuracion {
  text-align: left;
}

.configuracion label {
  display: block;
  margin-bottom: 8px;
  color: #023e8a;
  font-weight: bold;
}

.lugares {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 14px;
}

@media (max-width: 900px) {
  .panel-controles {
    grid-template-columns: 1fr;
  }

  .lugares {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  h1 {
    font-size: 36px;
  }

  .lugares {
    grid-template-columns: 1fr;
  }
}

.footer {
  margin-top: 28px;
  padding: 16px;
  color: #5f6b75;
  font-size: 14px;
}
</style>