/* 29.Sistema de Descuentos: */
//Aplica descuentos diferentes según categoría de cliente.

// Datos fijos
let categoria = "Premium"; // Puede ser: "Regular", "Gold", "Premium"
let totalCompra = 200;     // Total de la compra
let descuento = 0;

// Aplicar descuento según categoría usando switch
switch (categoria) {
  case "Regular":
    descuento = 0.05; // 5%
    break;
  case "Gold":
    descuento = 0.10; // 10%
    break;
  case "Premium":
    descuento = 0.15; // 15%
    break;
  default:
    descuento = 0;
    console.log("Categoría no válida");
}

// Calcular total con descuento
let totalConDescuento = totalCompra - (totalCompra * descuento);

console.log("Categoría: " + categoria);
console.log("Total de la compra: $" + totalCompra);
console.log("Descuento aplicado: " + (descuento * 100) + "%");
console.log("Total a pagar: $" + totalConDescuento);
