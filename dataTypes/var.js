
{
    // Deberia imprimir 'David'
    var nombre = 'Sebastian';
    nombre = 'David';
    console.log(`Dentro de bloque ${nombre}`);
}

{
    // Si no asigna valor la crea automaticamente como var
    apellido = 'Mercado';
    console.log(`Apellido dentro de bloque ${apellido}`);
}

// Deberia imprimir 'Sebastian'
console.log(`Fuera de bloque ${nombre}`);

console.log(`Apellido fuera de bloque ${apellido}`);