/*40.Simulador de Cajero Automático:*/
//Simula operaciones básicas de un cajero.

// Saldo inicial fijo
let saldo = 1000;

// Opción seleccionada (1=Consultar saldo, 2=Depositar, 3=Retirar, 4=Salir)
let opcion = 2; // <-- cambia este valor para probar

// Monto fijo para depositar o retirar
let monto = 200;

switch (opcion) {
  case 1:
    console.log("Tu saldo actual es: $" + saldo);
    break;

  case 2:
    saldo += monto; // sumar al saldo
    console.log("Depositaste $" + monto);
    console.log("Tu nuevo saldo es: $" + saldo);
    break;

  case 3:
    if (monto <= saldo) {
      saldo -= monto; // restar al saldo
      console.log("Retiraste $" + monto);
      console.log("Tu nuevo saldo es: $" + saldo);
    } else {
      console.log("Fondos insuficientes");
    }
    break;

  case 4:
    console.log("Gracias por usar el cajero. ¡Hasta pronto!");
    break;

  default:
    console.log("Opción no válida");
}
