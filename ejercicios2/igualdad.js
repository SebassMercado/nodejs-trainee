let precio = 5; 
let pagoConMoneda = 5; 
let pagoConBillete = "5"; 
let pagoConSuerte = true; 

console.log("¿EL PAGO ES IGUAL AL PRECIO?");

// 1. Número vs Número (Son iguales, no hay duda)
console.log("Pago normal:", pagoConMoneda == precio); // true

// 2. String vs Número (JS convierte el "5" en 5)
console.log("Pago con texto:", pagoConBillete == precio); // true

// 3. Booleano vs Número (JS convierte true en 1. ¿1 es igual a 5?)
console.log("Pago con suerte:", pagoConSuerte == precio); // false