import { createStore } from "vuex";
import usuarios from "../data/usuarios";

export default createStore({
  state: {
    usuarioActual: null,
    isAuthenticated: false,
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
  },

  getters: {
    usuarioActual: (state) => state.usuarioActual,
    isAuthenticated: (state) => state.isAuthenticated,
  },
});