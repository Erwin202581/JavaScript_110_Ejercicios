/* 92. Generador de Tablas:*/
//Función que genera tablas de multiplicar.

// Función que genera la tabla de multiplicar de un número
function tablaMultiplicar(numero) {
    console.log("Tabla de multiplicar del " + numero);

    for (let i = 1; i <= 10; i++) {
        console.log(numero + " x " + i + " = " + (numero * i));
    }
}

// Ejemplo de uso
tablaMultiplicar(5);  // Genera la tabla del 5
