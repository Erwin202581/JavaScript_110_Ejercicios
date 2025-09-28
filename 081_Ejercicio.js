/* 81. Función de Validación:*/
// Crea función que valide diferentes tipos de datos.

// Función de validación
function validarDato(tipo, valor) {
    switch (tipo) {
        case "numero":
            // Verifica si es un número
            return !isNaN(valor);

        case "texto":
            // Verifica si es una cadena de texto y no está vacía
            return typeof valor === "string" && valor.trim() !== "";

        case "email":
            // Validación sencilla de email (contiene @)
            return typeof valor === "string" && valor.includes("@");

        case "booleano":
            // Verifica si es true o false
            return typeof valor === "boolean";

        default:
            return false; // Tipo no reconocido
    }
}

// Ejemplos de uso
console.log(validarDato("numero", 123));       // true
console.log(validarDato("numero", "abc"));     // false
console.log(validarDato("texto", "Hola"));     // true
console.log(validarDato("texto", ""));         // false
console.log(validarDato("email", "test@x.com"));// true
console.log(validarDato("email", "test.com")); // false
console.log(validarDato("booleano", true));    // true
