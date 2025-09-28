/* 108. Descuento por Edad:*/
// Aplica descuentos según edad con ternario.

// Edad fija
let edad = 55;

// Precio original
let precio = 100;

// Aplicar descuento según edad
let precioFinal = (edad <= 12) ? precio * 0.5 :       // 50% para niños
                  (edad >= 60) ? precio * 0.7 :       // 30% para adultos mayores
                  precio;                              // precio normal para otros

console.log("Edad:", edad, "Precio final:", precioFinal);


