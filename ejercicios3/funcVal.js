const bomba = () => console.log("¡BOOM!");
const detonador = (accion) => accion(); 

detonador(bomba); 

