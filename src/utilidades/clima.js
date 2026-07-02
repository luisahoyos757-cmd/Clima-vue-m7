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
  diasCalurosos: maximas.filter((temp) => temp >= 30).length,
  diasTemplados: maximas.filter((temp) => temp >= 20 && temp < 30).length,
  diasFrios: maximas.filter((temp) => temp < 20).length,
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

export function generarAlerta(pronostico) {
  if (!pronostico || !pronostico.temperature_2m_max) {
    return null;
  }

  const maximas = pronostico.temperature_2m_max;
  const minimas = pronostico.temperature_2m_min;

  const promedio =
    maximas.reduce((suma, temp) => suma + temp, 0) / maximas.length;

  const diasCalurosos = maximas.filter((temp) => temp >= 30).length;
  const diasFrios = minimas.filter((temp) => temp <= 5).length;

  if (diasCalurosos >= 3) {
    return "🔥 Alerta: Se esperan varios días con temperaturas altas.";
  }

  if (diasFrios >= 3) {
    return "❄️ Alerta: Se esperan varios días con temperaturas muy bajas.";
  }

  if (promedio >= 28) {
    return "☀️ Alerta: La semana tendrá temperaturas elevadas en promedio.";
  }

  return "✅ No existen alertas meteorológicas para esta semana.";
}