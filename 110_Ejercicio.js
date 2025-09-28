/* 110. Estado de Agua:*/
// Determina estado (sólido, líquido, gaseoso) por

// Temperatura fija (°C)
let temperatura = 50;

// Determinar estado con ternario anidado
let estado = (temperatura <= 0) ? "Sólido (hielo)" :
             (temperatura > 0 && temperatura < 100) ? "Líquido (agua)" :
             (temperatura >= 100) ? "Gaseoso (vapor)" :
             "Temperatura inválida";

console.log("A", temperatura, "°C, el agua está en estado:", estado);
