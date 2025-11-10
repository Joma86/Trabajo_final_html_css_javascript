// Seleccionamos los elementos de nuestro formulario
let formulario = document.getElementById('formulario');
let botonEnviar = document.getElementById('enviar');

// Activamos el evento para cuando se pulsa el boton "enviar"
botonEnviar.addEventListener('click', (event) => {
    // Cancelamos temporalmente el envío de los datos del formulario hasta que sean correctos
    event.preventDefault();

    // Para saber si los parametros del formulario son correctos, usamos una condición
    correcto = validar();
    
    if (correcto == true) {
        formulario.submit();
    }
})

// Creamos una función para validar los parámetros del formulario

function validar() {
    // Seleccionamos cada parámetro del formulario
    let nombre = document.getElementById('nombre').value;
    let apellidos = document.getElementById('apellidos').value;
    let telefono = document.getElementById('telefono').value;
    let email = document.getElementById('email').value;
    let privacidad = document.getElementById('privacidad');

    // Validaciones de datos personales

    // Validamos el nombre
    if (nombre == null || nombre == "") {
        // Mostramos al usuario que debe completar el campo
        alert('El campo nombre no puede estar vacío');
        // Le decimos a la condición que el campo es incorrecto o está vacio
        return false;
    }
    // Creamos una variable con las expresiones regulares obligatorias para el nombre
    let nombre_regular = /^[A-Z a-zÑñÁáÉéÍíÓóÚú]{3,15}$/;
    // Usamos una condicion para comprobar que el usuario cumpla la expresión regular
    if (!nombre_regular.exec(nombre)) {
        // En caso de no cumplir con la expresion regular, se lo decimos al usuario
        alert("El nombre debe tener entre 3 y 15 caracteres y solo puede contener letras");
        // Indicamos a la condición que no se cumple con las condiciones obligatorias
        return false;
    }

    // Validamos los apellidos
    if (apellidos == null || apellidos == "") {
        alert('El campo apellidos no puede estar vacío');
        return false;
    }
    let apellidos_regular = /^[A-Z a-zÑñÁáÉéÍíÓóÚú]{4,40}$/;
    if (!apellidos_regular.exec(apellidos)) {
        alert("Los apellidos deben tener entre 4 y 40 caracteres y solo pueden contener letras");
        return false;
    }

    // Validamos el teléfono
    if (telefono == null || telefono == "") {
        alert("El campo teléfono no puede estar vacío");
        return false;
    }
    let telefono_re = /^[0-9]{9}$/;
    if (!telefono_re.exec(telefono)) {
        alert("El teléfono debe tener 9 caracteres y solo puede contener números");
        return false;
    }

    // Validamos el correo electrónico
    if (email == null || email == "") {
        alert("El campo correo electrónico no puede estar vacío");
        return false;
    }
    let email_re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!email_re.exec(email)) {
        alert("Escriba un correo electrónico válido");
        return false;
    }

    // Validamos las condiciones de privacidad
    if (!privacidad.checked) {
        alert('Debe aceptar la política de privacidad para enviar la solicitud');
        return false;
    } 

    // Validaciones del presupuesto

    // Seleccionamos cada parámetro del presupuesto
    const producto = document.getElementById('producto');
    const plazo = document.getElementById('plazo');
    const presupuesto = document.getElementById('presupuesto');

    // Validamos que se haya seleccionado un producto
    if (producto.value === "0" || producto.value === "" || producto.selectedIndex === 0) {
        alert("Debe seleccionar un producto antes de enviar el formulario");
        return false;
    }

    // Validamos que se haya indicado un plazo válido
    if (plazo.value === "" || Number(plazo.value) <= 0) {
        alert("Debe indicar un plazo válido (en meses)");
        return false;
    }

    // Validamos que se haya generado un presupuesto
    if (presupuesto.textContent.trim() === "" || presupuesto.textContent === 0) {
        alert("Debe elegir un producto y un plazo de entrega para calcular el presupuesto antes de enviar el formulario");
        return false;
    }

    // Si todo es correcto
    return true;
}


// Cálculo del presupuesto

// Seleccionamos los elementos del presupuesto
const producto = document.getElementById('producto');
const plazo = document.getElementById('plazo');
const extras = document.querySelectorAll('.extra');
const presupuesto = document.getElementById('presupuesto');

// Creamos la función que calcula el presupuesto
function calcularPresupuesto() {
    let total = parseFloat(producto.value);

    // Para calcular los extras seleccionados
    extras.forEach(extra => {
        if (extra.checked) total += parseFloat(extra.value);
    });

    // Para calcular el descuento según el plazo escogido
    const meses = parseInt(plazo.value);
    let descuento = 0;
    if (meses <= 3) descuento = 0;
    else if (meses <= 6) descuento = 0.05;
    else if (meses <= 12) descuento = 0.10;
    else descuento = 0.15;

    total = total - (total * descuento);

    if (isNaN(total) || total <= 0) total = 0;

    presupuesto.textContent = `Presupuesto estimado: ${total.toFixed(2)}€ (Descuento: ${(descuento * 100)}%)`;
}

// Actualizamos el presupuesto con cada cambio del usuario
producto.addEventListener('change', calcularPresupuesto);
plazo.addEventListener('input', calcularPresupuesto);
extras.forEach(extra => extra.addEventListener('change', calcularPresupuesto));

// Lógica del botón "Borrar"

// Seleccionamos el botón de borrar
const botonBorrar = document.getElementById('borrar');

// Activamos el evento para cuando se pulsa el botón "Borrar"
botonBorrar.addEventListener('click', (event) => {
    // Reiniciamos todos los campos del formulario
    formulario.reset();

    // Borramos el texto del presupuesto
    presupuesto.textContent = "";

    // Desmarcamos todos los extras (checkbox)
    extras.forEach(extra => extra.checked = false);

    // Reiniciamos el producto (select) y el plazo (input num.)
    producto.selectedIndex = 0;
    plazo.value = "";
});
