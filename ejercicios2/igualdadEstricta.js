

function validarAcceso(nivelRequerido, nivelUsuario) {
    console.log(`Comparando nivelRequerido vs Usuario nivelUsuario`);

    // // 1. Uso de Igualdad Débil (==)
    // if (nivelUsuario == nivelRequerido) {
    //     console.log("Acceso concedido con == (Coerción activada)");
    // } else {
    //     console.log("Acceso denegado con ==");
    // }

    if (nivelUsuario === nivelRequerido) {
        console.log(" Acceso concedido con === (Seguro)");
    } else {
        console.log("Acceso denegado con === (Los tipos NO coinciden)");
    }
}

validarAcceso(10, "10");

