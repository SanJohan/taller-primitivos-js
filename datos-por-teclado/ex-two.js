const prompt = require('prompt-sync')();

let num1 = Number(prompt("primer numero:"));
let num2 = Number(prompt("segundo numero:"));

let resultado = num1 + num2;
console.log(num1, "+", num2, "=", resultado);