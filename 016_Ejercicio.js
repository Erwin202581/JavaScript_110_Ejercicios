/*16.Secuencia Fibonacci: */
//Genera los primeros n números de Fibonacci.

let n = 10; // cantidad de números que quieres generar
let a = 0,
  b = 1;

console.log("Los primeros " + n + " números de Fibonacci son:");

for (let i = 0; i < n; i++) {
  console.log(a); // muestra el número actual
  let temp = a + b; // suma de los dos anteriores
  a = b; // el segundo pasa a ser el primero
  b = temp; // la suma pasa a ser el segundo
}
