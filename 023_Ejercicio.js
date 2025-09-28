/* 23 Estación del Año: */
//Determina la estación según el mes.

// Mes fijo (puedes cambiarlo del 1 al 12)
let mes = 9;  
let estacion;

switch (mes) {
  case 12:
  case 1:
  case 2:
    estacion = "Invierno";
    break;

  case 3:
  case 4:
  case 5:
    estacion = "Primavera";
    break;

  case 6:
  case 7:
  case 8:
    estacion = "Verano";
    break;

  case 9:
  case 10:
  case 11:
    estacion = "Otoño";
    break;

  default:
    estacion = "Mes inválido";
}

console.log("El mes " + mes + " corresponde a la estación: " + estacion);
