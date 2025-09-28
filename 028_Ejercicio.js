/* 28. Calculadora de Salario: */
// Calcula salario según horas trabajadas y tipo de empleado.

// Datos fijos para empezar
let tipoEmpleado = "B"; // Puede ser "A", "B" o "C"
let horasTrabajadas = 40; // Número de horas trabajadas
let salarioHora;

// Definir el salario por hora según tipo de empleado
switch (tipoEmpleado) {
  case "A":
    salarioHora = 20; // $20 por hora
    break;
  case "B":
    salarioHora = 15; // $15 por hora
    break;
  case "C":
    salarioHora = 10; // $10 por hora
    break;
  default:
    salarioHora = 0;
    console.log("Tipo de empleado no válido");
}

// Calcular el salario total
let salarioTotal = horasTrabajadas * salarioHora;

console.log("Empleado tipo: " + tipoEmpleado);
console.log("Horas trabajadas: " + horasTrabajadas);
console.log("Salario por hora: $" + salarioHora);
console.log("Salario total: $" + salarioTotal);


