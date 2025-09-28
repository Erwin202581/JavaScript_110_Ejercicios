/* 84.Validación de Email:*/
// Función que valida formato de email.

// Función que valida un email
function validarEmail(email) {
    // Expresión regular básica para validar formato de email
    let expresion = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return expresion.test(email);
}

// Ejemplos de uso
console.log(validarEmail("usuario@correo.com"));  // true
console.log(validarEmail("usuario@correo"));      // false
console.log(validarEmail("usuariocorreo.com"));   // false
