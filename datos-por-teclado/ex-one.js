const prompt = require('prompt-sync')();

let anio = prompt("Ingrese su año de nacimiento: ");
let anioActual = new Date().getFullYear();
let edad = anioActual - Number(anio);

console.log("Tu edad es:", edad, "años");