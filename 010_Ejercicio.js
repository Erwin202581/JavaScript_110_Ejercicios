/* 10.Año Bisiesto */
//Verifica si un año es bisiesto.

let año = 2024;

// Un año es bisiesto si:
// - Es divisible entre 4
// - Y no es divisible entre 100
// - O sí es divisible entre 400

if ((año % 4 === 0 && año % 100 !== 0) || (año % 400 === 0)) {
  console.log("Es año bisiesto");
} else {
  console.log("Es un año normal");
}