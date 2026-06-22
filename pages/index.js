import { useState } from "react";
import Head from "next/head";

export default function Home() {
  const [fechaInicio, setFechaInicio] = useState("2025-05-01");
  const [fechaFin, setFechaFin] = useState("2025-05-31");
  const [resultados, setResultados] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setCargando(true);
    setError(null);
    setResultados(null);

    try {
      const res = await fetch(`/api/envios?fechaInicio=${fechaInicio}&fechaFin=${fechaFin}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al consultar");
      setResultados(data.resultados);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  const granTotal = resultados?.reduce((sum, r) => sum + parseFloat(r.costoTotal), 0) ?? 0;

  return (
    <>
      <Head>
        <title>Mini Core Logística — MVC con Next.js</title>
      </Head>

      <div style={{ fontFamily: "sans-serif", maxWidth: 900, margin: "0 auto", padding: "2rem" }}>
        <h1>📦 Sistema de Costos de Envío</h1>
        <p>Patrón MVC implementado con Next.js + PostgreSQL</p>

        <form onSubmit={handleSubmit} style={{ display: "flex", gap: "1rem", margin: "1.5rem 0" }}>
          <div>
            <label>Fecha Inicio</label><br />
            <input type="date" value={fechaInicio} onChange={(e) => setFechaInicio(e.target.value)} required />
          </div>
          <div>
            <label>Fecha Fin</label><br />
            <input type="date" value={fechaFin} onChange={(e) => setFechaFin(e.target.value)} required />
          </div>
          <button type="submit" disabled={cargando} style={{ alignSelf: "flex-end" }}>
            {cargando ? "Calculando..." : "Calcular costos →"}
          </button>
        </form>

        {error && <p style={{ color: "red" }}>⚠️ {error}</p>}

        {resultados !== null && (
          <>
            <h2>Resultados — {fechaInicio} al {fechaFin}</h2>
            {resultados.length === 0 ? (
              <p>No se encontraron envíos en ese período.</p>
            ) : (
              <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    <th>Repartidor</th>
                    <th>Envíos</th>
                    <th>Total kg</th>
                    <th>Zona(s)</th>
                    <th>Tarifa/kg</th>
                    <th>Costo Total</th>
                  </tr>
                </thead>
                <tbody>
                  {resultados.map((r, i) => (
                    <tr key={i}>
                      <td>{r.nombre}</td>
                      <td>{r.cantidadEnvios}</td>
                      <td>{r.totalKg} kg</td>
                      <td>{r.zonas}</td>
                      <td>{r.tarifas}</td>
                      <td>${r.costoTotal}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={5}><strong>GRAN TOTAL</strong></td>
                    <td><strong>${granTotal.toFixed(2)}</strong></td>
                  </tr>
                </tfoot>
              </table>
            )}
          </>
        )}
      </div>
    </>
  );
}