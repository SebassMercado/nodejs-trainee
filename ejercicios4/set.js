const miSet = new Set();

miSet.add("Pikachu");
miSet.add("Charmander");
miSet.add("Pikachu");
miSet.add("squertel")// Intento repetido... ¡JS lo ignora!

console.log(miSet.size); // 2 (Solo hay dos pokémon distintos)
console.log(miSet.has("Pikachu")); // true