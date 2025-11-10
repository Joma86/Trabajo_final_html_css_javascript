fetch('assets/data/news.json')
    // Obtenemos la respuesta como texto
    .then(response => response.text()) 
    .then(data => {
        // Convertimos el texto JSON a objeto
        const noticias = JSON.parse(data);
        // Llamamos a la función para mostrar
        mostrarNoticias(noticias.noticias); 
    })
    // Manejamos los posibles errores
    .catch(error => console.error('Error al cargar el JSON:', error)); 

function mostrarNoticias(noticias) {
    // Seleccionamos el div con este id
    const contenedorNoticias = document.getElementById('contenedor-noticias');
    if (!contenedorNoticias) {
        console.error('El elemento #contenedor-noticias no existe');
        return;
    }
    
    noticias.forEach(noticia => {
        const divNoticia = document.createElement('div');
        divNoticia.innerHTML = `
            <h2>${noticia.titulo}</h2>
            <p>${noticia.resumen}</p>
            <a href="${noticia.url}">Leer más</a>
        `;
        contenedorNoticias.appendChild(divNoticia);
    });
}