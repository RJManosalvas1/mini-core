import pool from "../lib/db";

export async function getEnviosPorRango(fechaInicio, fechaFin) {
  const query = `
    SELECT
      r.id_repartidor,
      r.nombre        AS nombre_repartidor,
      e.peso_kg,
      e.fecha_envio,
      z.nombre_zona,
      z.tarifa_por_kg
    FROM envios e
    JOIN repartidor r ON e.id_repartidor = r.id_repartidor
    JOIN zonas      z ON e.id_zona       = z.id_zona
    WHERE e.fecha_envio BETWEEN $1 AND $2
    ORDER BY r.nombre, e.fecha_envio
  `;

  const { rows } = await pool.query(query, [fechaInicio, fechaFin]);
  return rows;
}