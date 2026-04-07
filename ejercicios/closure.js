function crearPersonaje(nombre) {
    let hp = 100; // Variable privada (está en el scope de la función padre)

    return function recibirDaño(cantidad) {
        hp = hp - cantidad;
        console.log(`${nombre} tiene ${hp} puntos de vida restantes.`);
    };
}

const heroe = crearPersonaje("Arturo");

heroe(20); // Arturo tiene 80 puntos de vida restantes.
heroe(30); // Arturo tiene 50 puntos de vida restantes.