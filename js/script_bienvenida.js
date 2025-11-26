document.addEventListener("DOMContentLoaded", function() {
    
    // Intentamos recuperar el nombre guardado en la memoria
    let nombre = localStorage.getItem("nombreUsuario");
    let apellido = localStorage.getItem("apellidoUsuario");

    // Si NO existe nombre guardado, entonces preguntamos
    if (!nombre || !apellido) {
        alert("¡Bienvenido al Proyecto Formularios!"); // Mensaje inicial
        
        nombre = prompt("Por favor, ingresa tu Nombre:");
        apellido = prompt("Por favor, ingresa tu Apellido:");

        // Validaciones por si deja vacío
        if (!nombre) nombre = "Visitante";
        if (!apellido) apellido = "";

        // GUARDAMOS los datos en la memoria del navegador
        localStorage.setItem("nombreUsuario", nombre);
        localStorage.setItem("apellidoUsuario", apellido);

        // Mensaje de bienvenida solo la primera vez
        alert("Hola " + nombre + " " + apellido + ", bienvenido por primera vez.");
    } 

    // Mostrar el nombre en la página (siempre se ejecuta)
    const userSpan = document.getElementById("user-name");
    if(userSpan) {
        userSpan.textContent = nombre + " " + apellido;
    }
});