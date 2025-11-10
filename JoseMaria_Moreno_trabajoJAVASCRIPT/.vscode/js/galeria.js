// Seleccionamos los elementos del carrusel
const contImag = document.getElementById('cont-imag');
const cajas = document.querySelectorAll('.caja');
const previa = document.getElementById('previa');
const siguiente = document.getElementById('siguiente');
const contenedorPuntos = document.getElementById('contenedor-puntos');

const content = ["foto1", "foto2", "foto3", "foto4", "foto5"]
const images = [
    "../assets/images/imagen1.jpg",
    "../assets/images/imagen2.jpg",
    "../assets/images/imagen3.jpg",
    "../assets/images/imagen4.jpg",
    "../assets/images/imagen5.jpg"
]

let currentIndex = 0;

//Crear un elemento "img" para cada imagen
cajas.forEach((caja) => {
    const img = document.createElement('img');
    img.alt = "Imagen del carrousel";
    img.width ="400";
    img.height = "448";
    img.draggable = false
    caja.appendChild(img);
})

//Creamos un "punto" para cada imagen
images.forEach(() => {
    const punto = document.createElement('div');
    punto.classList.add('punto', 'inactivo');
    contenedorPuntos.appendChild(punto);
})

// Creamos la función para cambiar de imagenes
function updateContImag() {
    const previa = (currentIndex -1 + content.length) % content.length;
    const siguiente = (currentIndex + 1) % content.length;

    cajas.forEach((caja, index) => {
        const img = caja.querySelector('img');
        if(index === 0) {
            img.src = images[previa];
        } else if (index === 1) {
            img.src = images[currentIndex]
        } else if (index=== 2) {
            img.src = images[siguiente]
        }
    })

    //Actualizar los "puntos" de las imagenes
    const puntos = document.querySelectorAll('.punto');
    puntos.forEach((punto, index) => {
        if(index === currentIndex) {
            punto.classList.add('activo');
            punto.classList.remove('inactivo');
        } else {
            punto.classList.remove('activo');
            punto.classList.add('inactivo');
        }
    })
}

// Evento para pasar a la imagen anterior (izquierda)
previa.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + content.length) % content.length;
    updateContImag();
})

// Evento para pasar a la imagen siguiente (derecha)
siguiente.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % content.length;
    updateContImag();
})

updateContImag();
