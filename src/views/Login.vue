<template>
  <main class="login">
    <section class="login-card">
      <h1>Iniciar sesión</h1>
      <p>Ingresa con un usuario de prueba para personalizar la App de Clima.</p>

      <form @submit.prevent="iniciarSesion">
        <label for="email">Correo</label>
        <input
          id="email"
          type="email"
          v-model="email"
          placeholder="admin@clima.com"
          required
        />

        <label for="password">Contraseña</label>
        <input
          id="password"
          type="password"
          v-model="password"
          placeholder="123456"
          required
        />

        <p v-if="error" class="error">{{ error }}</p>

        <button type="submit">Entrar</button>
      </form>

      <p class="ayuda">
        Usuario: admin@clima.com <br />
        Contraseña: 123456
      </p>
    </section>
  </main>
</template>

<script>
export default {
  name: "Login",

  data() {
    return {
      email: "",
      password: "",
      error: "",
    };
  },

  methods: {
    async iniciarSesion() {
      this.error = "";

      try {
        await this.$store.dispatch("login", {
          email: this.email,
          password: this.password,
        });

        this.$router.push("/");
      } catch (error) {
        this.error = error.message;
      }
    },
  },
};
</script>

<style scoped>
.login {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #eef6fb;
  padding: 20px;
}

.login-card {
  background: white;
  width: 100%;
  max-width: 430px;
  padding: 30px;
  border-radius: 18px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  text-align: center;
}

h1 {
  color: #023e8a;
  margin-bottom: 10px;
}

p {
  color: #5f6b75;
}

form {
  margin-top: 22px;
  text-align: left;
}

label {
  display: block;
  margin-bottom: 8px;
  color: #023e8a;
  font-weight: bold;
}

input {
  width: 100%;
  padding: 14px 16px;
  margin-bottom: 16px;
  border: 1px solid #d0d7de;
  border-radius: 10px;
  font-size: 16px;
}

button {
  width: 100%;
  padding: 14px;
  background: #0077b6;
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  cursor: pointer;
}

button:hover {
  background: #023e8a;
}

.error {
  color: #c1121f;
  font-weight: bold;
  text-align: center;
}

.ayuda {
  margin-top: 18px;
  font-size: 14px;
}
</style>