/* 85. Formateador de Fechas:*/
// Convierte fechas entre diferentes formatos.

// Función que da diferentes formatos de una fecha
function formatearFecha(fecha) {
    let dia = fecha.getDate();       // Día del mes
    let mes = fecha.getMonth() + 1;  // Mes (0-11, por eso sumamos 1)
    let anio = fecha.getFullYear();  // Año

    // Asegurar que día y mes tengan 2 dígitos
    if (dia < 10) dia = "0" + dia;
    if (mes < 10) mes = "0" + mes;

    console.log("Formato 1 (DD/MM/AAAA):", dia + "/" + mes + "/" + anio);
    console.log("Formato 2 (AAAA-MM-DD):", anio + "-" + mes + "-" + dia);
    console.log("Formato 3 (Mes Día, Año):", mes + "-" + dia + "-" + anio);
}

// Crear una fecha (ejemplo: 25 septiembre 2025)
let fechaEjemplo = new Date(2025, 8, 25); // Mes empieza en 0 (8 = septiembre)

formatearFecha(fechaEjemplo);
