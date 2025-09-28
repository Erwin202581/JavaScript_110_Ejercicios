/*Mayor de Tres Números:*/
//Encuentra el mayor de tres números usando if-else.

let num1 = 30
let num2 = 40
let num3 = 5

if (num1 > num2 && num1 > num3) {
    console.log(num1, "Es mayor que", num2, "y que", num3);
} else if (num2 > num1 && num2 > num3) {
    console.log(num2, "Es mayor que", num1, "y que", num3 );    
} else {
    console.log(num3, "Es mayor que", num1, "y que", num2);
}