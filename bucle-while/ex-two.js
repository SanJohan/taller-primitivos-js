const prompt = require('prompt-sync')();

let clave = prompt("ingrese la contraseña:");
let intentos = 0;

while (clave !== "1234") {
  clave = prompt("ingrese la contraseña:");
  intentos++;
  if (clave !== "1234") {
    console.log("incorrecto, intento " + intentos);
  }
}
console.log("contraseña correcta");