

function mostrarSaludo() {
    document.getElementById("resultadoSaludo").innerHTML =
        "Hola estudiante!";
}



document.getElementById("cambiarTexto")
    .addEventListener("click", function () {

        document.getElementById("textoDOM").innerHTML =
            "El texto ha cambiado";
    });



document.getElementById("botonEvento")
    .addEventListener("click", function () {

        alert("Has pulsado el botón");
    });



function numeroAleatorio() {

    let numero = Math.floor(Math.random() * 100);

    document.getElementById("resultadoMath").innerHTML =
        "Número aleatorio: " + numero;
}



function mostrarFecha() {

    let fecha = new Date();

    document.getElementById("resultadoFecha").innerHTML =
        fecha;
}



function saludarUsuario() {

    let nombre =
        document.getElementById("nombreInput").value;

    document.getElementById("mensajeFormulario").innerHTML =
        "Hola " + nombre;
}