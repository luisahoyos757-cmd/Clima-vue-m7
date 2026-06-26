export class ApiClima {
  constructor() {
    this.baseUrl = "https://api.open-meteo.com/v1/forecast";
  }

  async obtenerClimaCiudad(ciudad) {
    const url = `${this.baseUrl}?latitude=${ciudad.lat}&longitude=${ciudad.lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;

    const respuesta = await fetch(url);

    if (!respuesta.ok) {
      throw new Error("No se pudo obtener el clima");
    }

    const datos = await respuesta.json();

    return {
      ...ciudad,
      climaActual: datos.current_weather,
      pronostico: datos.daily,
    };
  }
}