/*93.Validador de Tarjeta:*/
// Algoritmo de Luhn para validar tarjetas.

// Función que valida un número de tarjeta con el algoritmo de Luhn
function validarTarjeta(numero) {
    let digitos = numero.toString().split("").map(Number); // Convertimos en array de dígitos
    let suma = 0;
    let alternar = false; // Bandera para duplicar cada segundo dígito desde la derecha

    // Recorremos los dígitos desde el último hacia atrás
    for (let i = digitos.length - 1; i >= 0; i--) {
        let d = digitos[i];

        if (alternar) {
            d = d * 2; // Duplicar
            if (d > 9) {
                d = d - 9; // Si es mayor que 9, restamos 9
            }
        }

        suma += d;
        alternar = !alternar; // Cambiamos la bandera
    }

    // Es válido si la suma es múltiplo de 10
    return suma % 10 === 0;
}

// Ejemplo de uso
console.log(validarTarjeta("4539578763621486")); // true (Visa válida de ejemplo)
console.log(validarTarjeta("1234567812345678")); // false
