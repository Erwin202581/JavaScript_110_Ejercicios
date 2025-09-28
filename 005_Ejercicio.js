/*Conversor de Temperatura */
//Convierte de Celsius a Fahrenheit y viceversa.

let gF = 60;
let gC = 40;

gradosF = (gC * 9) / 5 + 32;
gradosC = ((gF - 32) * 5) / 9;

console.log(gF, "grados Fahrenheit, equivale a: ", gradosC, "grados Celsius");
console.log(gC, "grados Celsious, equivale a: ", gradosF, "grados Fahrenheit");
