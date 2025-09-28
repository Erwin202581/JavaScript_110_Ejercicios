/* 82. Calculadora con Funciones:*/
// Implementa calculadora usando funciones para cada operación.

// Funciones para cada operación
function sumar(a, b) {
    return a + b;
}

function restar(a, b) {
    return a - b;
}

function multiplicar(a, b) {
    return a * b;
}

function dividir(a, b) {
    if (b === 0) {
        return "Error: no se puede dividir entre 0";
    }
    return a / b;
}

// Uso de las funciones
let num1 = 10;
let num2 = 5;

console.log("Suma:", sumar(num1, num2));
console.log("Resta:", restar(num1, num2));
console.log("Multiplicación:", multiplicar(num1, num2));
console.log("División:", dividir(num1, num2));
