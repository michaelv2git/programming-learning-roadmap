let inputSubtotal = "245000";
let subtotal = Number(inputSubtotal);
const cupon = "  promo15  ".trim().toUpperCase();
let membresia = true;
let envio = 0;
let inputDevoluciones = "0";
let devoluciones = Number(inputDevoluciones);

if (devoluciones === 0 && cupon === "PROMO15") {
    subtotal *= 0.85;
}

if (subtotal >= 200000 || membresia) {
    subtotal += envio;
} else if (subtotal < 80000) {
    subtotal += 18000;
} else if (subtotal < 200000 || membresia) {
    subtotal += 14000;
}

console.log(`El pago total a pagar es de: ${(subtotal * 1.19).toLocaleString()}`);
