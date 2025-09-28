/* 88. Función de Ordenamiento: */
//Crea función personalizada para ordenar arrays.

// Función que ordena un array usando el método burbuja
function ordenarArray(arr) {
    let n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // Intercambiar elementos
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }

    return arr;
}

// Ejemplo de uso
let numeros = [34, 12, 5, 66, 1, 89];
console.log("Array original:", numeros);
console.log("Array ordenado:", ordenarArray(numeros));
