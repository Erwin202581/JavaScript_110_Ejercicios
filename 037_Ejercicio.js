/* 37. Calculadora de Calorías: */
//Calcula calorías según actividad física y tiempo.

// Datos fijos
let actividad = "correr"; // opciones: "correr", "caminar", "nadar"
let tiempo = 30;          // tiempo en minutos
let caloriasPorMinuto;
let caloriasQuemadas;

// Determinar calorías quemadas por minuto según actividad
switch (actividad) {
  case "correr":
    caloriasPorMinuto = 10; // 10 calorías por minuto
    break;
  case "caminar":
    caloriasPorMinuto = 5;  // 5 calorías por minuto
    break;
  case "nadar":
    caloriasPorMinuto = 8;  // 8 calorías por minuto
    break;
  default:
    caloriasPorMinuto = 0;
    console.log("Actividad no válida");
}

// Calcular calorías quemadas
caloriasQuemadas = caloriasPorMinuto * tiempo;

console.log("Actividad: " + actividad);
console.log("Tiempo de ejercicio: " + tiempo + " minutos");
console.log("Calorías quemadas: " + caloriasQuemadas + " kcal");
