const prompt = require('prompt-sync')();

let num = Number(prompt("ingrese el numero: "));

for (let i = 1; i <= 10; i++) {
  let resultado = num * i;
  console.log(num, "x", i, "=", resultado);
}