/* 87. Función Recursiva Fibonacci:*/
//Implementa Fibonacci de forma recursiva.

// Función recursiva para Fibonacci
function fibonacci(n) {
    if (n === 0) return 0;   // Caso base
    if (n === 1) return 1;   // Caso base
    return fibonacci(n - 1) + fibonacci(n - 2); // Llamada recursiva
}

// Mostrar los primeros n números de Fibonacci
let n = 10; // Cambia este valor para más números
console.log("Serie Fibonacci con recursión:");
for (let i = 0; i < n; i++) {
    console.log(fibonacci(i));
}
