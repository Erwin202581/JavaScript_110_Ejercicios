/* 50.Palíndromo: */
// Verifica si un número o palabra es palíndromo.

// Texto fijo (puedes cambiarlo por un número o palabra)
let texto = "radar";

// Convertimos todo a minúsculas para evitar problemas con mayúsculas
texto = texto.toLowerCase();

// Variable para guardar el texto invertido
let invertido = "";

// Recorremos el texto de atrás hacia adelante
for (let i = texto.length - 1; i >= 0; i--) {
  invertido += texto[i];
}

// Verificamos si es igual al original
if (texto === invertido) {
  console.log(texto + " es un palíndromo.");
} else {
  console.log(texto + " no es un palíndromo.");
}
