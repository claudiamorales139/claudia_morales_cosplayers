
// ========================================
// CARGAR LOS EVENTOS
// ========================================

// Obtener los elementos del HTML
const listaEventos = document.getElementById("eventos-lista");
const plantillaEvento = document.getElementById("evento-template");

// Cargar los eventos desde el archivo JSON
fetch("../data/eventos.json")
    .then(response => response.json())
    .then(data => {

        // Recorrer los eventos
        data.eventos.forEach(evento => {

            // Copiar la plantilla
            const tarjeta = plantillaEvento.content.cloneNode(true);

            // Obtener los elementos de la tarjeta
            const imagen = tarjeta.querySelector(".event-card__image");
            const titulo = tarjeta.querySelector(".event-card__title");
            const detalles = tarjeta.querySelector(".event-card__details");
            const descripcion = tarjeta.querySelector(".event-card__description");
            const enlace = tarjeta.querySelector(".event-card__more");

            // Colocar la información del evento
            imagen.src = `../images/eventos/${evento.imagen}`;
            imagen.alt = `Imagen de ${evento.nombre}`;

            titulo.textContent = evento.nombre;
            detalles.textContent = `${evento.fecha} — ${evento.lugar.nombre}`;
            descripcion.textContent = evento.descripcion;

            // Enlace a la página del evento
            enlace.href = `evento.html?id=${evento.id}`;

            // Agregar la tarjeta al HTML
            listaEventos.appendChild(tarjeta);
        });

    })
    .catch(error => {
        console.error("Error al cargar los eventos:", error);
    });