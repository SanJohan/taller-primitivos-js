const prompt = require('prompt-sync')();

let limite = Number(prompt("ingrese el numero limite: "));
let i = 1;

while (i <= limite) {
  console.log("numero:", i);
  i++;
}