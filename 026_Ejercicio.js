/* 26.Sistema de Calificaciones:*/
//Convierte notas numéricas a letras (A, B, C, etc.).

// Nota numérica fija (puedes cambiarla)
let nota = 85;  
let calificacion;

switch (true) {
  case (nota >= 90 && nota <= 100):
    calificacion = "A";
    break;
  case (nota >= 80 && nota < 90):
    calificacion = "B";
    break;
  case (nota >= 70 && nota < 80):
    calificacion = "C";
    break;
  case (nota >= 60 && nota < 70):
    calificacion = "D";
    break;
  case (nota < 60 && nota >= 0):
    calificacion = "F";
    break;
  default:
    calificacion = "Nota inválida";
}

console.log("La nota " + nota + " corresponde a: " + calificacion);
