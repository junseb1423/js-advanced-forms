const formulario = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const usuario = document.getElementById("usuario");
const email = document.getElementById("email");
const fecha = document.getElementById("fecha");
const pais = document.getElementById("pais");
const password = document.getElementById("password");
const confirmar = document.getElementById("confirmar");
const terminos = document.getElementById("terminos");

const campos = document.querySelectorAll("input, select");

campos.forEach(campo => {

    // Evento INPUT: valida mientras el usuario escribe
    campo.addEventListener("input", function () {

        if (campo.checkValidity()) {
            campo.classList.remove("input-error");
            campo.classList.add("input-success");
        } else {
            campo.classList.remove("input-success");
            campo.classList.add("input-error");
        }

    });

    // Evento FOCUSOUT: muestra mensaje al salir del campo
    campo.addEventListener("focusout", function () {

        let mensaje = campo.nextElementSibling;

        // Crear el mensaje si no existe
        if (!mensaje || !mensaje.classList.contains("mensaje-error")) {
            mensaje = document.createElement("small");
            mensaje.classList.add("mensaje-error");
            campo.insertAdjacentElement("afterend", mensaje);
        }

        if (!campo.checkValidity()) {
            mensaje.textContent = "Este campo es obligatorio o contiene un valor inválido.";
        } else {
            mensaje.textContent = "";
        }

    });

});

campos.forEach(campo => {
    console.log(campo.id);
});

/*
    COMPARAR CONTRASEÑAS
*/

// Función para comparar contraseñas
function validarPassword() {

    if (password.value !== confirmar.value) {
        confirmar.setCustomValidity("Las contraseñas no coinciden.");
    } else {
        confirmar.setCustomValidity("");
    }

}

// Validar mientras el usuario escribe
password.addEventListener("input", validarPassword);
confirmar.addEventListener("input", validarPassword);

formulario.addEventListener("submit", function (e) {

    e.preventDefault();

    if (formulario.checkValidity()) {

        const formData = {};

        const campos = formulario.querySelectorAll("input, select");

        campos.forEach(campo => {
            if (campo.type === "checkbox") {
                formData[campo.name] = campo.checked;
            } else {
                formData[campo.name] = campo.value;
            }
        });

        console.table(formData);

    } else {
        formulario.reportValidity();
    }

});
