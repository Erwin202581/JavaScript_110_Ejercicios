/*73.Array de Objetos: */
//Ordena un array de objetos por una propiedad.

// Definimos un array de objetos (ejemplo: personas con nombre y edad)
let personas = [
  { nombre: "Ana", edad: 25 },
  { nombre: "Luis", edad: 30 },
  { nombre: "Pedro", edad: 20 },
  { nombre: "Maria", edad: 28 }
];

// Ordenamos el array por la propiedad "edad"
personas.sort(function(a, b) {
  return a.edad - b.edad; // orden ascendente (menor a mayor)
});

console.log("Personas ordenadas por edad:");
console.log(personas);
