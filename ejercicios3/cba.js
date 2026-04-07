const perro = { nombre: "Firulais" };
function ladrar(sonido) { console.log(`${this.nombre} dice ${sonido}`); }

ladrar.call(perro, "Guau");       
ladrar.apply(perro, ["Miau", "Guau"]);    
const perroLadrando = ladrar.bind(perro); 
perroLadrando("Grrr");