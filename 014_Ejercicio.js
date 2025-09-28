/* 14.Número Primo: */
//Verifica si un número es primo.

let numero = 8; // cámbialo por el número que quieras
let primo = true;

if (numero <= 1) {
  primo = false;
}

for (let i = 2; i < numero; i++) {
  if (numero % i === 0) {
    primo = false;
  }
}

if (primo) {
  console.log(numero + " es primo");
} else {
  console.log(numero + " no es primo");
}

 