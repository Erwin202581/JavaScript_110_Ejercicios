/* 59.Números Perfectos:*/
//Encuentra números perfectos hasta un límite.

// Límite hasta donde vamos a buscar
let limite = 1000;

console.log("Números perfectos hasta", limite, ":");

// Recorremos los números desde 2 hasta el límite
for (let num = 2; num <= limite; num++) {
  let sumaDivisores = 0;

  // Buscamos divisores de num
  for (let i = 1; i < num; i++) {
    if (num % i === 0) {
      sumaDivisores += i; // sumamos divisor
    }
  }

  // Verificamos si es perfecto
  if (sumaDivisores === num) {
    console.log(num);
  }
}
