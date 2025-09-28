/* 35.Sistema de Nómina: */
// Calcula pagos según tipo de contrato.

// Tipo de contrato (puedes cambiarlo)
let tipoContrato = "Tiempo completo"; // opciones: "Tiempo completo", "Medio tiempo", "Temporal"

// Horas trabajadas
let horasTrabajadas = 40; 
let pagoHora;
let salario;

// Determinar el pago por hora según tipo de contrato
switch (tipoContrato) {
  case "Tiempo completo":
    pagoHora = 20; // $20 por hora
    break;
  case "Medio tiempo":
    pagoHora = 15; // $15 por hora
    break;
  case "Temporal":
    pagoHora = 10; // $10 por hora
    break;
  default:
    pagoHora = 0;
    console.log("Tipo de contrato no válido");
}

// Calcular salario
salario = horasTrabajadas * pagoHora;

console.log("Tipo de contrato: " + tipoContrato);
console.log("Horas trabajadas: " + horasTrabajadas);
console.log("Pago por hora: $" + pagoHora);
console.log("Salario total: $" + salario);
