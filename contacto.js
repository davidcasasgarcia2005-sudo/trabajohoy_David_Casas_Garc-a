const nombreInput = document.getElementById('nombre');
const emailInput = document.getElementById('email');
const form = document.getElementById('miFormulario');

const nombresValidos = ['alex', 'juan', 'ana', 'pedro'];

function validarNombre() {
    const valor = nombreInput.value.toLowerCase();
    if (nombresValidos.includes(valor)) {
        nombreInput.style.backgroundImage = "url('img/icon-nombre.png'), url('img/valid.png')";
        nombreInput.style.backgroundPosition = "10px center, 390px center";
        nombreInput.setCustomValidity("");
    } else {
        nombreInput.style.backgroundImage = "url('img/icon-nombre.png'), url('img/invalid.png')";
        nombreInput.style.backgroundPosition = "10px center, 390px center";
        nombreInput.setCustomValidity("El usuario introducido no existe");
    }
}

function validarEmail() {
    const valor = emailInput.value.toLowerCase();
    if (valor.endsWith('.es')) {
        emailInput.style.backgroundImage = "url('img/icon-correo.png'), url('img/valid.png')";
        emailInput.style.backgroundPosition = "10px center, 390px center";
        emailInput.setCustomValidity("");
    } else {
        emailInput.style.backgroundImage = "url('img/icon-correo.png'), url('img/invalid.png')";
        emailInput.style.backgroundPosition = "10px center, 390px center";
        emailInput.setCustomValidity("Debes introducir una dirección de correo española (acabada en .es)");
    }
}

nombreInput.addEventListener('input', validarNombre);
emailInput.addEventListener('input', validarEmail);