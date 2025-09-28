/* 100. Sistema de Autenticación:*/
//Función que simula login con validación.

//  Datos guardados (usuario y contraseña correctos)
let usuarioCorrecto = "admin";
let contrasenaCorrecta = "1234";

// Función que valida login
function login(usuario, contrasena) {
  if (usuario === usuarioCorrecto && contrasena === contrasenaCorrecta) {
    return " Acceso permitido. Bienvenido " + usuario;
  } else {
    return " Acceso denegado. Usuario o contraseña incorrectos.";
  }
}

//  Ejemplo con valores fijos
console.log(login("admin", "1234"));  // correcto
console.log(login("admin", "0000"));  // incorrecto
console.log(login("erwin", "1234"));  // incorrecto
