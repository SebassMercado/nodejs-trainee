const miMapa = new Map();

// Guardamos datos (Llave, Valor)
miMapa.set("nombre", "Sebastian");
miMapa.set(10, "Diez en número");
miMapa.set("nombre", "Fabian"); // ¡La llave es un número!

console.log(miMapa.get("nombre")); // Sebastian
console.log(miMapa.has(10)); // true (¿Existe la llave 10?)