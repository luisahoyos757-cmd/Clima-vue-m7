# 🌤️ App de Clima - Módulo 6 (Vue.js)

## Descripción

Esta aplicación corresponde al proyecto del Módulo 6 del curso Front End Trainee. Consiste en una aplicación SPA (Single Page Application) desarrollada con Vue.js que permite consultar el clima actual de distintas ciudades utilizando la API de Open-Meteo.

La aplicación muestra información meteorológica en tiempo real, permite navegar entre diferentes vistas mediante Vue Router y consultar el pronóstico semanal junto con estadísticas climáticas.

## Funcionalidades

* Visualización del clima actual de distintas ciudades.
* Búsqueda de ciudades mediante un filtro.
* Cambio de unidad de temperatura entre Celsius (°C) y Fahrenheit (°F).
* Vista de detalle con:

* Temperatura actual.
* Velocidad del viento.* Pronóstico semanal.
* Estadísticas de temperatura (máxima, mínima y promedio).
* Navegación entre vistas utilizando Vue Router sin recargar la página.

## Vistas

### Home (/)

* Listado de ciudades.
* Buscador por nombre.
* Selector de unidad de temperatura.
* Tarjetas con información del clima.

### Detalle (/lugar/:id)

* Información ampliada de la ciudad.
* Pronóstico semanal.
* Estadísticas del clima.
* Enlace para volver al inicio.

## Tecnologías utilizadas

* Vue.js
* Vue Router
* JavaScript
* HTML5
* CSS3
* Vite
* Open-Meteo API

## Instalación

Clonar el repositorio:

git clone URL_DEL_REPOSITORIO

Ingresar a la carpeta:

cd clima-vue-m6

Instalar dependencias:

npm install

Ejecutar el proyecto:

npm run dev

## Repositorio
-https://github.com/luisahoyos757-cmd/Clima-vue-m6.git
