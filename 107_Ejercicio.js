/* 107. Día Laboral:*/
// Determina si un día es laboral o fin de semana.

// Día fijo (1=Lunes, 2=Martes, ..., 7=Domingo)
let dia = 6;

// Determinar si es laboral o fin de semana
let tipoDia = (dia >= 1 && dia <= 5) ? "Día Laboral" :
              (dia === 6 || dia === 7) ? "Fin de Semana" :
              "Día inválido";

console.log("Día", dia, ":", tipoDia);
