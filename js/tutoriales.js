// ========================================
// CARGAR TUTORIALES DESTACADOS
// ========================================

// Elementos del HTML
const listaTutoriales = document.getElementById("tutoriales-lista");
const plantillaTutorial = document.getElementById("tutorial-template");
const buscador = document.getElementById("buscar-tutorial");
const botonesFiltro = document.querySelectorAll(".filter-button");
const botonLimpiar = document.getElementById("limpiar-filtros");

// Variables para almacenar los tutoriales
let todosLosTutoriales = [];
let tutorialesDestacados = [];
let dificultadSeleccionada = "";


// ========================================
// MOSTRAR TUTORIALES
// ========================================

function mostrarTutoriales(tutoriales) {

    // Limpiar las tarjetas anteriores
    listaTutoriales.innerHTML = "";

    // Mostrar cada tutorial
    tutoriales.forEach(tutorial => {

        // Copiar la plantilla HTML
        const tarjeta = plantillaTutorial.content.cloneNode(true);

        // Obtener los elementos de la tarjeta
        const imagen = tarjeta.querySelector(".tutorial-card__image");
        const titulo = tarjeta.querySelector(".tutorial-card__title");
        const detalles = tarjeta.querySelector(".tutorial-card__details");
        const enlace = tarjeta.querySelector(".tutorial-card__more");

        // Construir la ruta de las imágenes
        const rutaImagenes = `../images/tutoriales/${tutorial.categoria}/${tutorial.slug}/`;

        // Colocar la información del tutorial
        imagen.src = rutaImagenes + tutorial.imagen;
        imagen.alt = tutorial.titulo;

        titulo.textContent = tutorial.titulo;

        // Mostrar categoría y dificultad
        const categoria = tutorial.categoria.charAt(0).toUpperCase()
            + tutorial.categoria.slice(1);

        const dificultad = tutorial.dificultad.charAt(0).toUpperCase()
            + tutorial.dificultad.slice(1);

        detalles.textContent = `${categoria} · ${dificultad}`;

        // Enlace a la página de detalle
        enlace.href = `tutorial.html?slug=${tutorial.slug}`;

        // Añadir la tarjeta
        listaTutoriales.appendChild(tarjeta);

    });

}


// ========================================
// BUSCADOR Y FILTROS
// ========================================

function aplicarFiltros() {

    const textoBusqueda = buscador.value.toLowerCase().trim();

    // Si hay una búsqueda o una dificultad seleccionada,
    // utilizar todos los tutoriales
    const hayFiltros = textoBusqueda !== "" || dificultadSeleccionada !== "";

    const tutorialesDisponibles = hayFiltros
        ? todosLosTutoriales
        : tutorialesDestacados;

    // Aplicar los filtros
    const resultados = tutorialesDisponibles.filter(tutorial => {

        const coincideBusqueda = tutorial.titulo
            .toLowerCase()
            .includes(textoBusqueda);

        const coincideDificultad = dificultadSeleccionada === ""
            || tutorial.dificultad === dificultadSeleccionada;

        return coincideBusqueda && coincideDificultad;

    });

    mostrarTutoriales(resultados);

}


// Buscador
buscador.addEventListener("input", aplicarFiltros);


// Filtros por dificultad
botonesFiltro.forEach(boton => {

    boton.addEventListener("click", () => {

        dificultadSeleccionada = boton.dataset.difficulty;

        aplicarFiltros();

    });

});


// Limpiar filtros
botonLimpiar.addEventListener("click", () => {

    buscador.value = "";
    dificultadSeleccionada = "";

    aplicarFiltros();

});


// ========================================
// CARGAR DATOS DEL JSON
// ========================================

async function cargarTutoriales() {

    try {

        const respuesta = await fetch("../data/tutoriales.json");

        if (!respuesta.ok) {
            throw new Error("No se pudo cargar el archivo JSON");
        }

        const datos = await respuesta.json();

        // Guardar todos los tutoriales
        todosLosTutoriales = datos.tutoriales;

        // Seleccionar únicamente los destacados
        tutorialesDestacados = todosLosTutoriales.filter(
            tutorial => tutorial.destacado === true
        );

        // Mostrar los destacados inicialmente
        mostrarTutoriales(tutorialesDestacados);

    } catch (error) {

        console.error("Error al cargar los tutoriales:", error);

        listaTutoriales.textContent = "No se pudieron cargar los tutoriales.";

    }

}

// Ejecutar la función
cargarTutoriales();