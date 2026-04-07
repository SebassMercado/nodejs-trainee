function detectorDeMentiras(valor) {
    if (valor) {
        console.log(`El valor  ${valor}  es TRUTHY: ¡Pasa a la fiesta!`);
    } else {
        console.log(` El valor ${valor} es FALSY: Se queda afuera.`);
    }
}


detectorDeMentiras(0);         
detectorDeMentiras("");        
detectorDeMentiras(undefined); 

console.log("---");


detectorDeMentiras("0");       
detectorDeMentiras([]);        
detectorDeMentiras(" ");       