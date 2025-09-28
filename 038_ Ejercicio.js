/*38.Sistema de Puntos:*/
//Asigna puntos según compras y calcula beneficios.

// Monto de la compra (puedes cambiarlo)
let compra = 250; // valor en moneda local
let puntos;
let beneficio;

// Asignar puntos según rango de compra usando switch
switch (true) {
  case (compra < 100):
    puntos = 10;
    beneficio = "Descuento de 5% en próxima compra";
    break;
  case (compra >= 100 && compra < 200):
    puntos = 20;
    beneficio = "Descuento de 10% en próxima compra";
    break;
  case (compra >= 200 && compra < 500):
    puntos = 50;
    beneficio = "Descuento de 15% en próxima compra";
    break;
  case (compra >= 500):
    puntos = 100;
    beneficio = "Descuento de 20% en próxima compra";
    break;
  default:
    puntos = 0;
    beneficio = "Sin beneficios";
}

console.log("Monto de la compra: $" + compra);
console.log("Puntos asignados: " + puntos);
console.log("Beneficio: " + beneficio);
