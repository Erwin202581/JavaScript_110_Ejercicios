/* 83. Generador de Contraseñas: */
// Función que genera contraseñas aleatorias seguras.

// Función que genera una contraseña aleatoria
function generarContrasena(longitud) {
    // Caracteres permitidos
    let caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";

    let contrasena = "";

    for (let i = 0; i < longitud; i++) {
        // Escoge un índice aleatorio
        let indice = Math.floor(Math.random() * caracteres.length);
        // Añade el carácter a la contraseña
        contrasena += caracteres[indice];
    }

    return contrasena;
}

// Ejemplo: generar una contraseña de 10 caracteres
console.log("Contraseña generada:", generarContrasena(10));
