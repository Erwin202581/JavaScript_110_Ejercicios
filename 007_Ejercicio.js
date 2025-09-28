/*Validación de Contraseña */
//Verifica si una contraseña tiene al menos 8 caracteres.

let contraseña = "java";

if (contraseña.length < 4) {
  console.log("Caracteres incorrectos");
} else if (contraseña === "java") {
  console.log("Contraseña correcta");
}
