export function calcularEstadisticas(pronostico) {
  const maximas = pronostico.temperature_2m_max;
  const minimas = pronostico.temperature_2m_min;

  const maxima = Math.max(...maximas);
  const minima = Math.min(...minimas);

  const promedio =
    maximas.reduce((suma, temp) => suma + temp, 0) / maximas.length;

  return {
    maxima: maxima.toFixed(1),
    minima: minima.toFixed(1),
    promedio: promedio.toFixed(1),
  };
}

export function obtenerEstado(temperatura) {
  if (temperatura >= 30) {
    return "Caluroso";
  } else if (temperatura >= 20) {
    return "Templado";
  } else if (temperatura >= 10) {
    return "Frío";
  } else {
    return "Muy frío";
  }
}

export function obtenerIcono(temperatura) {
  if (temperatura >= 30) {
    return "☀️";
  } else if (temperatura >= 20) {
    return "⛅";
  } else if (temperatura >= 10) {
    return "🌧️";
  } else {
    return "❄️";
  }
}

export function convertirAFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}