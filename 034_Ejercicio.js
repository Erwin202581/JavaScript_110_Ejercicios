/*34. Calculadora Científica Básica: */
//Implementa funciones como raíz cuadrada, potencia, etc.

// Función que queremos realizar (puedes cambiarla)
let operacion = "raiz"; // opciones: "raiz", "potencia", "valor_abs"

// Valor fijo para operar
let numero = 16;
let resultado;

switch (operacion) {
  case "raiz":
    resultado = Math.sqrt(numero);
    console.log("La raíz cuadrada de " + numero + " es: " + resultado);
    break;

  case "potencia":
    let exponente = 3; // elevar a la potencia 3
    resultado = Math.pow(numero, exponente);
    console.log(numero + " elevado a la " + exponente + " es: " + resultado);
    break;

  case "valor_abs":
    resultado = Math.abs(-numero); // valor absoluto
    console.log("El valor absoluto de -" + numero + " es: " + resultado);
    break;

  default:
    console.log("Operación no válida");
}
