const nombre = 'Santiago';

{
    // Deberia imprimir 'David'
    // let nombre = 'Sebastian';
    nombre = 'David';
    console.log(`Dentro de bloque ${nombre}`);
}

// Deberia imprimir 'Sebastian'
console.log(`Fuera de bloque ${nombre}`);

