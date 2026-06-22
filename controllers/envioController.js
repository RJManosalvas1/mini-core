import { getEnviosPorRango } from "../models/envioModel";

export async function calcularCostosPorRepartidor(fechaInicio, fechaFin) {
  // 1. Pedimos los datos crudos al Model
  const envios = await getEnviosPorRango(fechaInicio, fechaFin);

  // 2. Agrupamos por repartidor usando un Map
  const mapa = new Map();

  for (const envio of envios) {
    const id = envio.id_repartidor;
    const costoPorEnvio = parseFloat(envio.peso_kg) * parseFloat(envio.tarifa_por_kg);

    if (!mapa.has(id)) {
      mapa.set(id, {
        nombre: envio.nombre_repartidor,
        cantidadEnvios: 0,
        totalKg: 0,
        zonas: new Set(),
        tarifas: new Set(),
        costoTotal: 0,
      });
    }

    const acum = mapa.get(id);
    acum.cantidadEnvios += 1;
    acum.totalKg += parseFloat(envio.peso_kg);
    acum.zonas.add(envio.nombre_zona);
    acum.tarifas.add(`$${parseFloat(envio.tarifa_por_kg).toFixed(2)}`);
    acum.costoTotal += costoPorEnvio;
  }

  // 3. Convertimos el Map a un array legible para la View
  const resultado = Array.from(mapa.values()).map((r) => ({
    nombre: r.nombre,
    cantidadEnvios: r.cantidadEnvios,
    totalKg: r.totalKg.toFixed(2),
    zonas: Array.from(r.zonas).join(", "),
    tarifas: Array.from(r.tarifas).join(", "),
    costoTotal: r.costoTotal.toFixed(2),
  }));

  resultado.sort((a, b) => a.nombre.localeCompare(b.nombre));

  return resultado;
}