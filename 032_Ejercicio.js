/* 32.Sistema de Transporte: */
// Calcula tarifas según medio de transporte y distancia.

// Datos fijos
let transporte = "bus";   // opciones: "bus", "taxi", "tren"
let distancia = 10;       // distancia en kilómetros
let tarifa;

// Calcular tarifa según el medio de transporte
switch (transporte) {
  case "bus":
    tarifa = distancia * 0.5;  // $0.5 por km
    break;
  case "taxi":
    tarifa = distancia * 1.5;  // $1.5 por km
    break;
  case "tren":
    tarifa = distancia * 0.8;  // $0.8 por km
    break;
  default:
    tarifa = 0;
    console.log("Medio de transporte no válido");
}

console.log("Medio de transporte: " + transporte);
console.log("Distancia: " + distancia + " km");
console.log("Tarifa a pagar: $" + tarifa);
