import { calcularCostosPorRepartidor } from "../../controllers/envioController";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Método no permitido" });
  }

  const { fechaInicio, fechaFin } = req.query;

  if (!fechaInicio || !fechaFin) {
    return res.status(400).json({ error: "Se requieren fechaInicio y fechaFin" });
  }

  try {
    const resultados = await calcularCostosPorRepartidor(fechaInicio, fechaFin);
    return res.status(200).json({ resultados });
  } catch (error) {
    console.error("Error en /api/envios:", error);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
}