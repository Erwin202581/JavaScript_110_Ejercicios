/* 13.Suma de Dígitos*/
//Calcula la suma de los dígitos de un número.

let num = 345;
let suma = 0;

//convertimos a strig y recorremos cada carácter


let digitos = num.toString();

for (let i = 0; i < digitos.length; i++) {
    suma += Number(digitos[i]);
}

console.log("La suma de dos números es igual a: ", + suma);

