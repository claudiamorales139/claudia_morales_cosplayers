
// Obtener la categoría seleccionada desde la URL
const parametros = new URLSearchParams(window.location.search);
const categoriaActual = parametros.get("categoria");

// Obtener los elementos HTML
const listaTutoriales = document.getElementById("tutoriales-lista");
const plantillaTutorial = document.getElementById("tutorial-template");

// Obtener los elementos del encabezado de categoría
const tituloCategoria = document.getElementById("categoria-titulo");
const descripcionCategoria = document.getElementById("categoria-descripcion");
const breadcrumbCategoria = document.getElementById("categoria-breadcrumb");
const tituloListado = document.getElementById("categoria-listado-titulo");
const buscador = document.getElementById("buscar-tutorial");
const botonesFiltro = document.querySelectorAll(".filter-button");
const botonLimpiar = document.getElementById("limpiar-filtros");
// Información de las categorías
const categorias = {
    pelucas: {
        nombre: "Pelucas",
        descripcion: "Aprende a cuidar, modificar y estilizar pelucas para conseguir el aspecto que buscas."
    },

    prendas: {
        nombre: "Prendas",
        descripcion: "Aprende a confeccionar, adaptar y modificar prendas para tus cosplays."
    },

    accesorios: {
        nombre: "Accesorios",
        descripcion: "Descubre cómo crear y personalizar accesorios para complementar tus cosplays."
    },

    maquillaje: {
        nombre: "Maquillaje",
        descripcion: "Aprende técnicas de maquillaje para representar diferentes personajes."
    },

    utileria: {
        nombre: "Utilería",
        descripcion: "Descubre cómo crear objetos y elementos para dar vida a tus personajes."
    },

    calzado: {
        nombre: "Calzado",
        descripcion: "Aprende a adaptar y personalizar calzado para completar tus cosplays."
    }
};

// Actualizar el contenido de la categoría
const categoriaSeleccionada = categorias[categoriaActual];

if (categoriaSeleccionada) {

    tituloCategoria.textContent = categoriaSeleccionada.nombre;
    descripcionCategoria.textContent = categoriaSeleccionada.descripcion;
    breadcrumbCategoria.textContent = categoriaSeleccionada.nombre;
    tituloListado.textContent = `Tutoriales de ${categoriaSeleccionada.nombre.toLowerCase()}`;
    buscador.placeholder = `Buscar tutoriales de ${categoriaSeleccionada.nombre.toLowerCase()}`;

}

    // Variables para almacenar los tutoriales
let tutorialesCategoria = [];

// Cargar los tutoriales desde el archivo JSON
fetch("../data/tutoriales.json")
    .then(respuesta => respuesta.json())
    .then(datos => {

        // Filtrar los tutoriales de la categoría seleccionada
        tutorialesCategoria = datos.tutoriales.filter(tutorial =>
            tutorial.categoria === categoriaActual
        );

        // Ordenar los tutoriales alfabéticamente
        tutorialesCategoria.sort((a, b) =>
            a.titulo.localeCompare(b.titulo, "es")
        );

        // Mostrar los tutoriales
        mostrarTutoriales(tutorialesCategoria);

    })
    .catch(error => {
        console.error("Error al cargar los tutoriales:", error);
    });


// Función para mostrar las tarjetas de tutoriales
function mostrarTutoriales(tutoriales) {

    // Limpiar las tarjetas anteriores
    listaTutoriales.innerHTML = "";

    // Mostrar cada tutorial
    tutoriales.forEach(tutorial => {

        // Clonar la plantilla HTML
        const tarjeta = plantillaTutorial.content.cloneNode(true);

        // Obtener los elementos de la tarjeta
        const imagen = tarjeta.querySelector(".tutorial-card__image");
        const titulo = tarjeta.querySelector(".tutorial-card__title");
        const detalles = tarjeta.querySelector(".tutorial-card__details");
        const enlace = tarjeta.querySelector(".tutorial-card__more");

        // Asignar la información del tutorial
        imagen.src = `../images/tutoriales/${tutorial.categoria}/${tutorial.slug}/${tutorial.imagen}`;
        imagen.alt = tutorial.titulo;

        titulo.textContent = tutorial.titulo;
        detalles.textContent = `Dificultad: ${tutorial.dificultad}`;

        enlace.href = `tutorial.html?slug=${tutorial.slug}`;

        // Agregar la tarjeta a la página
        listaTutoriales.appendChild(tarjeta);

    });

}

// Dificultad seleccionada
let dificultadSeleccionada = "";

// Aplicar búsqueda y filtros
function aplicarFiltros() {

    // Obtener el texto escrito en el buscador
    const textoBusqueda = buscador.value.toLowerCase().trim();

    // Filtrar los tutoriales
    const resultados = tutorialesCategoria.filter(tutorial => {

        const coincideBusqueda = tutorial.titulo
            .toLowerCase()
            .includes(textoBusqueda);

        const coincideDificultad = dificultadSeleccionada === ""
            || tutorial.dificultad === dificultadSeleccionada;

        return coincideBusqueda && coincideDificultad;

    });

    // Mostrar los resultados
    mostrarTutoriales(resultados);

}

// Detectar cambios en el buscador
buscador.addEventListener("input", aplicarFiltros);


// Detectar clics en los filtros
botonesFiltro.forEach(boton => {

    boton.addEventListener("click", () => {

        dificultadSeleccionada = boton.dataset.difficulty;

        aplicarFiltros();

    });

});


// Limpiar búsqueda y filtros
botonLimpiar.addEventListener("click", () => {

    // Vaciar el buscador
    buscador.value = "";

    // Restablecer la dificultad
    dificultadSeleccionada = "";

    // Mostrar todos los tutoriales
    aplicarFiltros();

});
