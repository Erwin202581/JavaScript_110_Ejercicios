/* 43. Factorial con For:*/
//Factorial con For: Calcula factorial usando bucle for.

let numero = 5;

let factoria = 1;

for (let i = 1; i <= numero; i++) {
  factoria = factoria + i;
}

console.log("El factorial de: " + numero + " es: " + factoria);
