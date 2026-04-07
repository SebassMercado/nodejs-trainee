let precioProducto = 100;
let impuesto = "25";

let totalCoercion = precioProducto + impuesto; 

console.log("")
console.log("Coercion");
console.log("Resultado de 100 + '25':", totalCoercion); 
console.log("Tipo de dato final:", typeof totalCoercion);


let impuestoConvertido = Number(impuesto); 
let totalCasting = precioProducto + impuestoConvertido;
console.log("")
console.log("CASTING");
console.log("Resultado de 100 + Number('25'):", totalCasting);
console.log("Tipo de dato final:", typeof totalCasting);