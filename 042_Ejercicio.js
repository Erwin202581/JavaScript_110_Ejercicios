/*42.Suma de Números:*/
//Calcula la suma de los primeros n números naturales.

let n = 10;

let suma = 0;

for (let i = 1; i <= n; i++) {
    suma = suma + i;
}

console.log("La suma de los primeros ", +n+ " números naturales es: " + suma);