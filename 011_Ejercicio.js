/* Calculadora de Descuento */
//Aplica un descuento porcentual a un precio.

let valorcompra = 15000;
let porcentaje = 0.15;
let descuento = valorcompra * porcentaje;
let valorpagar = valorcompra - descuento;

if (valorcompra > 10000) {
  console.log("Tiene un descuento de: ", "$",descuento);
  console.log("El valor total a pagar es de: ", "$",valorpagar);
} else {
  console.log("No tiene descuento");
}
