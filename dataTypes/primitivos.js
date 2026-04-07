// 1. NUMBER: Enteros y decimales
let edad = 25;
let precio = 99.99;

// 2. STRING: Texto (puedes usar "", '', o ``)
let nombre = "Sebas";
let saludo = `Hola, mi nombre es ${nombre}`; // Template string

// 3. BOOLEAN: Valores lógicos
let esMayorDeEdad = true;
let tieneCuenta = false;

// 4. UNDEFINED: Variable declarada pero sin valor
let cajaVacia; 
console.log(cajaVacia); // undefined

// 5. NULL: Ausencia intencional de valor
let resultadoBusqueda = null;

// 6. SYMBOL: Identificador único (avanzado)
let idUnico = Symbol('id');

// PROBANDO TIPOS
console.log(typeof edad);   // "number"
console.log(typeof nombre); // "string"