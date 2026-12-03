
// ==========================================
// PERSONAJES
// ==========================================

// Elementos del HTML
const listaPersonajes = document.getElementById("personajes-lista");
const buscadorPersonajes = document.getElementById("buscar-personaje");
const mensajeVacio = document.getElementById("personajes-vacios");
const paginacion = document.getElementById("personajes-paginacion");
const plantillaPersonaje = document.getElementById("personaje-template");

// Variables
let personajes = [];
let personajesFiltrados = [];
let paginaActual = 1;

const personajesPorPagina = 8;


// ==========================================
// OBTENER LAS OBRAS DE CADA PERSONAJE
// ==========================================

function obtenerObras(personaje) {

    if (Array.isArray(personaje.obras)) {
        return personaje.obras;
    }

    return [
        personaje.obra,
        personaje.obra2
    ].filter(Boolean);
}


// ==========================================
// PREPARAR LA RUTA DE LAS IMÁGENES
// ==========================================

function obtenerRutaImagen(personaje) {

    const carpeta = personaje.nombre.split(" ")[0].toLowerCase();

    return `../images/personajes/${carpeta}/${personaje.imagen}`;
}


// ==========================================
// MOSTRAR LAS TARJETAS
// ==========================================

function mostrarPersonajes() {

    listaPersonajes.innerHTML = "";

    const inicio = (paginaActual - 1) * personajesPorPagina;
    const fin = inicio + personajesPorPagina;

    const personajesPagina = personajesFiltrados.slice(inicio, fin);

    personajesPagina.forEach(personaje => {

        const tarjeta = plantillaPersonaje.content.cloneNode(true);

        const enlace = tarjeta.querySelector(".personaje-card__link");
        const imagen = tarjeta.querySelector(".personaje-card__image");
        const nombre = tarjeta.querySelector(".personaje-card__name");
        const obras = tarjeta.querySelector(".personaje-card__works");

        // Enlace al detalle del personaje
        enlace.href = `personaje.html?id=${personaje.id}`;

        // Imagen
        imagen.src = obtenerRutaImagen(personaje);
        imagen.alt = personaje.nombre;

        imagen.onerror = function () {
            console.error("No se pudo cargar la imagen:", imagen.src);
        };

        // Nombre
        nombre.textContent = personaje.nombre;

        // Obras relacionadas
        obras.textContent = obtenerObras(personaje).join(" · ");

        listaPersonajes.appendChild(tarjeta);

    });

    // Mostrar u ocultar mensaje sin resultados
    mensajeVacio.hidden = personajesFiltrados.length !== 0;

    // Actualizar paginación
    mostrarPaginacion();
}


// ==========================================
// BUSCAR PERSONAJES
// ==========================================

function buscarPersonajes() {

    const texto = buscadorPersonajes.value.toLowerCase().trim();

    if (texto === "") {

        personajesFiltrados = [...personajes];

    } else {

        // Coincidencias por nombre
        const coincidenciasNombre = personajes.filter(personaje =>
            personaje.nombre.toLowerCase().includes(texto)
        );

        // Coincidencias por obra
        const coincidenciasObra = personajes.filter(personaje =>
            obtenerObras(personaje).some(obra =>
                obra.toLowerCase().includes(texto)
            )
        );

        // Evitar repetir personajes y priorizar coincidencias por nombre
        personajesFiltrados = [
            ...coincidenciasNombre,
            ...coincidenciasObra.filter(personaje =>
                !coincidenciasNombre.includes(personaje)
            )
        ];

    }

    paginaActual = 1;

    mostrarPersonajes();
}


// ==========================================
// PAGINACIÓN
// ==========================================

function mostrarPaginacion() {

    paginacion.innerHTML = "";

    const totalPaginas = Math.ceil(
        personajesFiltrados.length / personajesPorPagina
    );


    // Botón anterior
    const botonAnterior = document.createElement("button");

    botonAnterior.type = "button";
    botonAnterior.textContent = "‹";
    botonAnterior.disabled = paginaActual === 1;
    botonAnterior.setAttribute("aria-label", "Página anterior");

    botonAnterior.addEventListener("click", () => {

        if (paginaActual > 1) {
            paginaActual--;
            mostrarPersonajes();
        }

    });

    // Indicador de página
    const indicador = document.createElement("span");

    indicador.textContent = `${paginaActual} de ${totalPaginas}`;

    // Botón siguiente
    const botonSiguiente = document.createElement("button");

    botonSiguiente.type = "button";
    botonSiguiente.textContent = "›";
    botonSiguiente.disabled = paginaActual === totalPaginas;
    botonSiguiente.setAttribute("aria-label", "Página siguiente");

    botonSiguiente.addEventListener("click", () => {

        if (paginaActual < totalPaginas) {
            paginaActual++;
            mostrarPersonajes();
        }

    });

    paginacion.appendChild(botonAnterior);
    paginacion.appendChild(indicador);
    paginacion.appendChild(botonSiguiente);

}


// ==========================================
// CARGAR LOS PERSONAJES DESDE EL JSON
// ==========================================

fetch("../data/personajes.json")

    .then(respuesta => {

        if (!respuesta.ok) {
            throw new Error("No se pudo cargar personajes.json");
        }

        return respuesta.json();

    })

    .then(datos => {

    // Ordenar personajes alfabéticamente por nombre
    personajes = datos.personajes.sort((a, b) =>
        a.nombre.localeCompare(b.nombre, "es", {
            sensitivity: "base"
        })
    );

    personajesFiltrados = [...personajes];

    mostrarPersonajes();
    })

    .catch(error => {

        console.error("Error al cargar los personajes:", error);

        listaPersonajes.innerHTML = "";
        mensajeVacio.hidden = false;
        mensajeVacio.textContent = "No se pudieron cargar los personajes.";

    });
