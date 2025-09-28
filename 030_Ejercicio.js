/* 30.Juego de Piedra, Papel o Tijera: */
//Implementa el juego clásico.

// Jugador y computadora (valores fijos para empezar)
let jugador = "piedra";       // opciones: "piedra", "papel", "tijera"
let computadora = "tijera";   // la computadora elige otra opción

switch (jugador) {
  case "piedra":
    switch (computadora) {
      case "piedra":
        console.log("Empate!");
        break;
      case "papel":
        console.log("¡Gana la computadora!");
        break;
      case "tijera":
        console.log("¡Gana el jugador!");
        break;
    }
    break;

  case "papel":
    switch (computadora) {
      case "piedra":
        console.log("¡Gana el jugador!");
        break;
      case "papel":
        console.log("Empate!");
        break;
      case "tijera":
        console.log("¡Gana la computadora!");
        break;
    }
    break;

  case "tijera":
    switch (computadora) {
      case "piedra":
        console.log("¡Gana la computadora!");
        break;
      case "papel":
        console.log("¡Gana el jugador!");
        break;
      case "tijera":
        console.log("Empate!");
        break;
    }
    break;

  default:
    console.log("Opción del jugador no válida");
}
