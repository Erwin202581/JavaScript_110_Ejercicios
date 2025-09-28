/* 98. Generador de Reportes:*/ 
// Función que genera reportes desde datos.

// Datos de ejemplo: lista de ventas
const ventas = [
  { id: 1, producto: "Camisa", categoria: "Ropa", cantidad: 3, precio: 20.0 },
  { id: 2, producto: "Pantalón", categoria: "Ropa", cantidad: 2, precio: 35.0 },
  { id: 3, producto: "Taza", categoria: "Hogar", cantidad: 5, precio: 7.5 },
  { id: 4, producto: "Camisa", categoria: "Ropa", cantidad: 1, precio: 20.0 },
  { id: 5, producto: "Libreta", categoria: "Oficina", cantidad: 10, precio: 2.0 }
];

// Función auxiliar: suma, promedio, min, max, count sobre una lista de números
function resumenNumerico(lista) {
  const count = lista.length;
  if (count === 0) return { count: 0, total: 0, promedio: 0, minimo: 0, maximo: 0 };

  const total = lista.reduce((acc, v) => acc + v, 0);
  const promedio = total / count;
  const minimo = Math.min(...lista);
  const maximo = Math.max(...lista);

  return { count, total, promedio, minimo, maximo };
}

// Función principal: genera reporte desde datos (array de objetos)
function generarReporteVentas(data) {
  // 1) Calculamos métricas generales
  const importes = data.map(item => item.cantidad * item.precio); // total por línea
  const cantidades = data.map(item => item.cantidad);

  const resumenImportes = resumenNumerico(importes);
  const resumenCantidades = resumenNumerico(cantidades);

  // 2) Agrupar por categoría (suma de importes y cantidades)
  const porCategoria = {};
  for (const item of data) {
    const cat = item.categoria;
    const importe = item.cantidad * item.precio;

    if (!porCategoria[cat]) {
      porCategoria[cat] = { cantidad: 0, importe: 0 };
    }
    porCategoria[cat].cantidad += item.cantidad;
    porCategoria[cat].importe += importe;
  }

  // 3) Construir reporte de texto sencillo
  let reporte = "";
  reporte += "=== REPORTE DE VENTAS ===\n\n";
  reporte += `Total líneas: ${resumenImportes.count}\n`;
  reporte += `Ventas totales (valor): $${resumenImportes.total.toFixed(2)}\n`;
  reporte += `Promedio por línea: $${resumenImportes.promedio.toFixed(2)}\n`;
  reporte += `Cantidad total de unidades: ${resumenCantidades.total}\n\n`;

  reporte += "Ventas por categoría:\n";
  for (const cat in porCategoria) {
    reporte += ` - ${cat}: unidades=${porCategoria[cat].cantidad}, importe=$${porCategoria[cat].importe.toFixed(2)}\n`;
  }

  // 4) Opcional: crear CSV simple con filas originales + total por línea
  const csvHeader = "id,producto,categoria,cantidad,precio,importe";
  const csvRows = data.map(it => {
    const importe = (it.cantidad * it.precio).toFixed(2);
    return `${it.id},${it.producto},${it.categoria},${it.cantidad},${it.precio},${importe}`;
  });
  const csv = [csvHeader, ...csvRows].join("\n");

  // 5) Devolver un objeto con todo lo útil
  return {
    resumenImportes,
    resumenCantidades,
    porCategoria,
    reporteTexto: reporte,
    csv // string CSV listo para guardar/exportar si quieres
  };
}

// --------------------
// Usar la función
// --------------------
const reporte = generarReporteVentas(ventas);
console.log(reporte.reporteTexto);

// Si quieres ver el CSV (por ejemplo para descargarlo):
console.log("\n-- CSV --\n");
console.log(reporte.csv);

