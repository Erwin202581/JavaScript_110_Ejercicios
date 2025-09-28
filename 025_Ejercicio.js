/* 25. Conversor de Unidades: */
// Convierte entre diferentes unidades de medida.

// Tipo de conversión que queremos hacer
let conversion = "m_a_km"; // opciones: "m_a_km", "km_a_m", "cm_a_m", "m_a_cm"

// Valor fijo que queremos convertir
let valor = 1500;  

let resultado;

switch (conversion) {
  case "m_a_km":
    resultado = valor / 1000;
    console.log(valor + " metros son " + resultado + " kilómetros.");
    break;

  case "km_a_m":
    resultado = valor * 1000;
    console.log(valor + " kilómetros son " + resultado + " metros.");
    break;

  case "cm_a_m":
    resultado = valor / 100;
    console.log(valor + " centímetros son " + resultado + " metros.");
    break;

  case "m_a_cm":
    resultado = valor * 100;
    console.log(valor + " metros son " + resultado + " centímetros.");
    break;

  default:
    console.log("Tipo de conversión no válido.");
}
