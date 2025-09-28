/* 94. Cifrado César:*/
// Implementa cifrado César para textos.

// Función para cifrar con César
function cifrarCesar(texto, desplazamiento) {
    let resultado = "";

    for (let i = 0; i < texto.length; i++) {
        let char = texto[i];

        // Si es una letra mayúscula (A-Z)
        if (char >= 'A' && char <= 'Z') {
            let codigo = (char.charCodeAt(0) - 65 + desplazamiento) % 26;
            resultado += String.fromCharCode(codigo + 65);
        }
        // Si es una letra minúscula (a-z)
        else if (char >= 'a' && char <= 'z') {
            let codigo = (char.charCodeAt(0) - 97 + desplazamiento) % 26;
            resultado += String.fromCharCode(codigo + 97);
        }
        // Si es un espacio u otro carácter, se deja igual
        else {
            resultado += char;
        }
    }

    return resultado;
}

// Función para descifrar con César
function descifrarCesar(texto, desplazamiento) {
    return cifrarCesar(texto, (26 - desplazamiento) % 26);
}

// Ejemplo de uso
let mensaje = "Hola Mundo";
let cifrado = cifrarCesar(mensaje, 3);   // Desplazamos 3 letras
console.log("Texto cifrado:", cifrado);

let original = descifrarCesar(cifrado, 3);
console.log("Texto original:", original);
