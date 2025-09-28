/* 89. Manipulador de Strings:*/
//Función con diversas operaciones sobre strings.

// Función que hace diferentes operaciones con strings
function manipularString(texto) {
    console.log("Texto original:", texto);

    // Convertir a mayúsculas
    console.log("Mayúsculas:", texto.toUpperCase());

    // Convertir a minúsculas
    console.log("Minúsculas:", texto.toLowerCase());

    // Longitud del texto
    console.log("Cantidad de caracteres:", texto.length);

    // Primer carácter
    console.log("Primer carácter:", texto[0]);

    // Último carácter
    console.log("Último carácter:", texto[texto.length - 1]);

    // Invertir el string
    let invertido = texto.split("").reverse().join("");
    console.log("Invertido:", invertido);

    // Reemplazar una palabra
    let reemplazado = texto.replace("JavaScript", "JS");
    console.log("Reemplazado:", reemplazado);
}

// Ejemplo de uso
manipularString("Hola mundo en JavaScript");
