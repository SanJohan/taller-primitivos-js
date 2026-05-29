
const prompt = require('prompt-sync')();

let edad = Number(prompt("Ingrese su edad: "));

if (edad >= 18) {
  console.log("Puedes entrar");
} else {
  console.log("No puedes entrar");
}