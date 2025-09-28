/* 31. Calculadora de Impuestos: */
// Calcula impuestos según diferentes rangos de ingresos.

// Ingreso fijo
let ingreso = 4500; // valor en dólares o moneda local
let impuesto;

// Calcular impuesto según rango usando switch
switch (true) {
  case (ingreso <= 1000):
    impuesto = ingreso * 0.05; // 5%
    break;
  case (ingreso > 1000 && ingreso <= 3000):
    impuesto = ingreso * 0.10; // 10%
    break;
  case (ingreso > 3000 && ingreso <= 5000):
    impuesto = ingreso * 0.15; // 15%
    break;
  case (ingreso > 5000):
    impuesto = ingreso * 0.20; // 20%
    break;
  default:
    impuesto = 0;
    console.log("Ingreso inválido");
}

console.log("Ingreso: $" + ingreso);
console.log("Impuesto a pagar: $" + impuesto);

