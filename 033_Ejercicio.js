/* 33. Conversor de Tiempo:*/
// Convierte entre segundos, minutos y horas.

// Tipo de conversión (puedes cambiarlo)
let conversion = "seg_a_min"; // opciones: "seg_a_min", "min_a_seg", "min_a_h", "h_a_min"

// Valor fijo que queremos convertir
let valor = 3600;  

let resultado;

switch (conversion) {
  case "seg_a_min":
    resultado = valor / 60;
    console.log(valor + " segundos son " + resultado + " minutos.");
    break;

  case "min_a_seg":
    resultado = valor * 60;
    console.log(valor + " minutos son " + resultado + " segundos.");
    break;

  case "min_a_h":
    resultado = valor / 60;
    console.log(valor + " minutos son " + resultado + " horas.");
    break;

  case "h_a_min":
    resultado = valor * 60;
    console.log(valor + " horas son " + resultado + " minutos.");
    break;

  default:
    console.log("Tipo de conversión no válido.");
}
