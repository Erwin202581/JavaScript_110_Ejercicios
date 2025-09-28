/* Calculadora de Propina */
//Calcula diferentes porcentajes de propina para una cuenta.

let cuenta1 = 5000;
let cuenta2 = 10000;
let cuenta3 = 15000;

let porcentaje = 0.1;

let cuentaTotal = cuenta1 + cuenta2 + cuenta3;

let propina1 = cuenta1 * porcentaje;
let propina2 = cuenta2 * porcentaje;
let propina3 = cuenta3 * porcentaje;
let sumaPropina = propina1 + propina2 + propina3;
let sumacuenta = cuenta1 + cuenta2 + cuenta3;
let totalpagar = sumacuenta + sumaPropina;

console.log("La propina de la cuenta1", cuenta1, "es de", propina1);
console.log("La propina de la cuenta2", cuenta2, "es de", propina2);
console.log("La propina de la cuenta3", cuenta3, "es de", propina3);
console.log("La suma de las propinas obtenidas es de: ", sumaPropina);
console.log("EL total al pagar mas propina es de: ", totalpagar);
