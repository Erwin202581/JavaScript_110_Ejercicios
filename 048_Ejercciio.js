/* 48. Contador de Vocales: */
//Cuenta las vocales en una cadena de texto.

// Texto fijo (puedes cambiarlo)
let texto = "Hola Mundo";

// Pasamos todo a minúsculas para no tener problemas
texto = texto.toLowerCase();

// Variable para contar las vocales
let contador = 0;

// Recorremos cada letra con un for
for (let i = 0; i < texto.length; i++) {
  let letra = texto[i];

  // Verificamos si la letra es una vocal
  if (letra === "a" || letra === "e" || letra === "i" || letra === "o" || letra === "u") {
    contador++;
  }
}

console.log("El texto tiene " + contador + " vocales.");
