/* 21. Calculadora con Switch: */
// Implementa una calculadora usando switch para las operaciones.
// Dos números fijos
let num1 = 10;
let num2 = 5;

// Operación que queremos hacer (+, -, *, /)
let operacion = "*";  

let resultado;

switch (operacion) {
  case "+":
    resultado = num1 + num2;
    console.log("La suma es: " + resultado);
    break;

  case "-":
    resultado = num1 - num2;
    console.log("La resta es: " + resultado);
    break;

  case "*":
    resultado = num1 * num2;
    console.log("La multiplicación es: " + resultado);
    break;

  case "/":
    resultado = num1 / num2;
    console.log("La división es: " + resultado);
    break;

  default:
    console.log("Operación no válida");
}
