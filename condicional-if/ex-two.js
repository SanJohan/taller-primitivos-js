
const prompt = require('prompt-sync')();

let numero = Number(prompt("Ingrese un número: "));

if (numero > 0) {
  console.log(numero, "es positivo");
} else if (numero < 0) {
  console.log(numero, "es negativo");
} else {
  console.log("Es cero");
}