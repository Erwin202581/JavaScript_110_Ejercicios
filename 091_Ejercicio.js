/* 91. Conversor de Bases con Funciones:*/
// Convierte entre bases numéricas.

// Función: Decimal a Binario
function decimalABinario(num) {
    return num.toString(2); // base 2
}

// Función: Decimal a Octal
function decimalAOctal(num) {
    return num.toString(8); // base 8
}

// Función: Decimal a Hexadecimal
function decimalAHex(num) {
    return num.toString(16).toUpperCase(); // base 16 en mayúscula
}

// Función: Cualquier base a Decimal
function baseADecimal(numStr, base) {
    return parseInt(numStr, base);
}

// Ejemplo de uso
let numero = 25;

console.log("Número decimal:", numero);
console.log("Binario:", decimalABinario(numero));
console.log("Octal:", decimalAOctal(numero));
console.log("Hexadecimal:", decimalAHex(numero));

console.log("De binario '11001' a decimal:", baseADecimal("11001", 2));
console.log("De octal '31' a decimal:", baseADecimal("31", 8));
console.log("De hexadecimal '19' a decimal:", baseADecimal("19", 16));
