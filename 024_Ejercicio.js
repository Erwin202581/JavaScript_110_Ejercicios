/* Calculadora de Figuras: */


// Figura que queremos calcular (puedes cambiar: "cuadrado", "rectangulo", "triangulo")
let figura = "cuadrado";

let area, perimetro;

switch (figura) {
  case "cuadrado":
    let lado = 5; // valor fijo
    area = lado * lado;
    perimetro = 4 * lado;
    console.log("Cuadrado → Área: " + area + ", Perímetro: " + perimetro);
    break;

  case "rectangulo":
    let base = 6;   // valor fijo
    let altura = 3; // valor fijo
    area = base * altura;
    perimetro = 2 * (base + altura);
    console.log("Rectángulo → Área: " + area + ", Perímetro: " + perimetro);
    break;

  case "triangulo":
    let lado1 = 3;
    let lado2 = 4;
    let lado3 = 5;
    let alturaTri = 4; // altura correspondiente a la base
    area = (5 * alturaTri) / 2; // base = 5
    perimetro = lado1 + lado2 + lado3;
    console.log("Triángulo → Área: " + area + ", Perímetro: " + perimetro);
    break;

  default:
    console.log("Figura no válida");
}
