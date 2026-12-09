let inputIngresoMensual = "4200000";
let ingresoMensual = Number(inputIngresoMensual);
let inputDeudasMensuales = "1100000";
let deudasMensuales = Number(inputDeudasMensuales);
let puntajeCrediticio = 715;
let antiguedadLaboral = 14;
let inputReportes = "true";
let reportes = inputReportes === "true";
let message;

if (ingresoMensual <= 0 || (Number.isNaN(ingresoMensual) || Number.isNaN(deudasMensuales))) {
    message = "El dato ingresado es inválido";
}

console.log(message);
