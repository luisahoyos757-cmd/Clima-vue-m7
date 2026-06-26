# 🌤️ App de Clima - Módulo 7

## Descripción

Aplicación SPA desarrollada con Vue.js que permite consultar el clima de distintas ciudades mediante la API Open-Meteo. En esta versión se incorpora un sistema básico de autenticación utilizando Vuex para gestionar el estado global del usuario, además de rutas protegidas y personalización según el usuario autenticado.

## Sistema de usuarios

La autenticación se realiza mediante usuarios simulados (mock). Al iniciar sesión, Vuex almacena la información del usuario:

- Nombre
- Correo electrónico
- Preferencia de temperatura (°C / °F)
- Lugares favoritos

## Funcionalidades

- Consulta del clima actual de distintas ciudades.
- Búsqueda de ciudades.
- Cambio de unidad de temperatura.
- Inicio y cierre de sesión.
- Estado global de autenticación con Vuex.
- Visualización del usuario autenticado.
- Gestión de preferencias de temperatura.
- Visualización de lugares favoritos.
- Rutas protegidas mediante Vue Router.

## Usuarios de prueba

**Correo:** `admin@clima.com`

**Contraseña:** `123456`

## Rutas

- `/` → Página principal.
- `/lugar/:id` → Detalle del clima de una ciudad.
- `/login` → Inicio de sesión.
- `/registro` → Registro simulado.
- `/favoritos` → Lugares favoritos (ruta protegida).
- `/preferencias` → Preferencias del usuario (ruta protegida).

## Tecnologías utilizadas

- Vue.js 3
- Vue Router
- Vuex
- JavaScript
- HTML5
- CSS3
- Vite
- Open-Meteo API

## Instalación

Clonar el repositorio:

`git clone https://github.com/luisahoyos757-cmd/Clima-vue-m7.git`

Ingresar a la carpeta:

`cd clima-vue-m6`

Instalar dependencias:

`npm install`

Ejecutar la aplicación:

`npm run dev`

## Repositorio

-https://github.com/luisahoyos757-cmd/Clima-vue-m7.git