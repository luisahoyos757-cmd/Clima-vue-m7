import { createStore } from "vuex";
import usuarios from "../data/usuarios";
import { ciudadesBase } from "../data/lugares";
import { ApiClima } from "../services/apiClima";

const api = new ApiClima();

export default createStore({
  state: {
    usuarioActual: null,
    isAuthenticated: false,

    lugares: [],
    lugarSeleccionado: null,
    cargando: false,
    error: null,
  },

  mutations: {
    SET_USUARIO(state, usuario) {
      state.usuarioActual = usuario;
      state.isAuthenticated = true;
    },

    CERRAR_SESION(state) {
      state.usuarioActual = null;
      state.isAuthenticated = false;
    },

    ACTUALIZAR_UNIDAD(state, unidad) {
      if (state.usuarioActual) {
        state.usuarioActual.preferencias.unidad = unidad;
      }
    },

    SET_LUGARES(state, lugares) {
      state.lugares = lugares;
    },

    SET_LUGAR_SELECCIONADO(state, lugar) {
      state.lugarSeleccionado = lugar;
    },

    SET_CARGANDO(state, valor) {
      state.cargando = valor;
    },

    SET_ERROR(state, mensaje) {
      state.error = mensaje;
    },
  },

  actions: {
    login({ commit }, credenciales) {
      const usuarioEncontrado = usuarios.find(
        (usuario) =>
          usuario.email === credenciales.email &&
          usuario.password === credenciales.password
      );

      if (!usuarioEncontrado) {
        throw new Error("Usuario o contraseña incorrectos");
      }

      const usuarioSinPassword = {
        id: usuarioEncontrado.id,
        nombre: usuarioEncontrado.nombre,
        email: usuarioEncontrado.email,
        preferencias: usuarioEncontrado.preferencias,
        favoritos: usuarioEncontrado.favoritos,
      };

      commit("SET_USUARIO", usuarioSinPassword);
    },

    logout({ commit }) {
      commit("CERRAR_SESION");
    },

    async cargarLugares({ commit }) {
      commit("SET_CARGANDO", true);
      commit("SET_ERROR", null);

      try {
        const datos = [];

        for (const ciudad of ciudadesBase) {
          const clima = await api.obtenerClimaCiudad(ciudad);
          datos.push(clima);
        }

        commit("SET_LUGARES", datos);
      } catch (error) {
        commit("SET_ERROR", "No se pudo cargar la información del clima.");
        commit("SET_LUGARES", []);
      } finally {
        commit("SET_CARGANDO", false);
      }
    },

    async cargarLugarSeleccionado({ commit }, id) {
      commit("SET_CARGANDO", true);
      commit("SET_ERROR", null);
      commit("SET_LUGAR_SELECCIONADO", null);

      try {
        const ciudad = ciudadesBase.find((item) => item.id === Number(id));

        if (!ciudad) {
          throw new Error("Lugar no encontrado");
        }

        const clima = await api.obtenerClimaCiudad(ciudad);
        commit("SET_LUGAR_SELECCIONADO", clima);
      } catch (error) {
        commit("SET_ERROR", "No se pudo cargar el detalle del lugar.");
      } finally {
        commit("SET_CARGANDO", false);
      }
    },
  },

  getters: {
    usuarioActual: (state) => state.usuarioActual,
    isAuthenticated: (state) => state.isAuthenticated,

    lugares: (state) => state.lugares,
    lugarSeleccionado: (state) => state.lugarSeleccionado,
    cargando: (state) => state.cargando,
    error: (state) => state.error,
  },
});