<template>
    <main class="registro">
        <section class="registro-card">
            <h1>Crear cuenta</h1>
            <p>Registro de usuario (simulado).</p>

            <form @submit.prevent="registrar">
                <label for="nombre">Nombre</label>
                <input id="nombre" type="text" v-model="nombre" required />

                <label for="email">Correo</label>
                <input id="email" type="email" v-model="email" required />

                <label for="password">Contraseña</label>
                <input id="password" type="password" v-model="password" required />

                <button type="submit">
                    Registrarse
                </button>
            </form>

            <p v-if="mensaje" class="mensaje">
                {{ mensaje }}
            </p>

            <RouterLink class="volver" to="/login">
                Ir al inicio de sesión
            </RouterLink>
        </section>
    </main>
</template>

<script>
export default {
    name: "Registro",

    data() {
        return {
            nombre: "",
            email: "",
            password: "",
            mensaje: "",
        };
    },

    methods: {
        registrar() {
            this.mensaje =
                "Registro simulado realizado correctamente. Para probar la aplicación utiliza las credenciales de prueba disponibles en la pantalla de inicio de sesión.";
        },
    },
};
</script>

<style scoped>
.registro {
    display: flex;
    justify-content: center;
    padding: 40px 20px;
}

.registro-card {
    width: 100%;
    max-width: 450px;
    background: white;
    padding: 30px;
    border-radius: 16px;
    box-shadow: 0 4px 14px rgba(0, 0, 0, .12);
}

h1 {
    color: #023e8a;
    margin-bottom: 10px;
}

label {
    display: block;
    margin: 15px 0 8px;
    font-weight: bold;
}

input {
    width: 100%;
    padding: 12px;
    border: 1px solid #d0d7de;
    border-radius: 8px;
}

button {
    width: 100%;
    margin-top: 22px;
    padding: 12px;
    background: #0077b6;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
}

button:hover {
    background: #023e8a;
}

.mensaje {
    margin-top: 20px;
    color: green;
    font-weight: bold;
}

.volver {
    display: inline-block;
    margin-top: 20px;
    color: #0077b6;
    text-decoration: none;
}
</style>