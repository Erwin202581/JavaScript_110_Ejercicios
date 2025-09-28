/* 46.Patrón de Asteriscos:*/
//Crea diferentes patrones con asteriscos usando bucles.


let filas = 5;

console.log("Triángulo de asteriscos:");

for (let i = 1; i <= filas; i++) {
  let linea = "";
  for (let j = 1; j <= i; j++) {
    linea += "* ";
  }
  console.log(linea);
}
