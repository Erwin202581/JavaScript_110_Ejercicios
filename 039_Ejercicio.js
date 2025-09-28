/* 39. Conversor de Bases: */
//Convierte números entre binario, decimal y hexadecimal.

// Número fijo para convertir (puedes cambiarlo)
let numero = 25; 
let opcion = 3; // 1=Decimal a Binario, 2=Decimal a Hexadecimal, 3=Binario a Decimal, 4=Hexadecimal a Decimal
let resultado;

switch (opcion) {
  case 1:
    // Decimal a Binario
    resultado = numero.toString(2);
    console.log(numero + " en binario es " + resultado);
    break;

  case 2:
    // Decimal a Hexadecimal
    resultado = numero.toString(16);
    console.log(numero + " en hexadecimal es " + resultado);
    break;

  case 3:
    // Binario a Decimal (el número debe estar en binario como string)
    numero = "11001"; // 25 en binario
    resultado = parseInt(numero, 2);
    console.log(numero + " en decimal es " + resultado);
    break;

  case 4:
    // Hexadecimal a Decimal (el número debe estar en string)
    numero = "19"; // 25 en hexadecimal
    resultado = parseInt(numero, 16);
    console.log(numero + " en decimal es " + resultado);
    break;

  default:
    console.log("Opción no válida");
}
