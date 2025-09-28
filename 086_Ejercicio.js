/* 86. Contador de Palabras:*/
// Cuenta palabras en un texto.

// Función para contar palabras
function contarPalabras(texto) {
    // Quitamos espacios al inicio y final
    texto = texto.trim();

    // Si el texto está vacío
    if (texto === "") {
        return 0;
    }

    // Dividimos el texto por espacios y contamos
    let palabras = texto.split(/\s+/);
    return palabras.length;
}

// Ejemplo de uso
let textoEjemplo = "Hola mundo, estoy aprendiendo JavaScript";
console.log("Texto:", textoEjemplo);
console.log("Cantidad de palabras:", contarPalabras(textoEjemplo));
