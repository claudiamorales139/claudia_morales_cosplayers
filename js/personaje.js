
// ==========================================
// DETALLE DE PERSONAJE
// ==========================================

// Obtener los elementos del HTML

const imagenPrincipal = document.getElementById("personaje-imagen");
const nombrePrincipal = document.getElementById("personaje-nombre");
const obrasPrincipal = document.getElementById("personaje-obras");

const nombreCard = document.getElementById("personaje-nombre-card");
const obrasCard = document.getElementById("personaje-obras-card");

const descripcionPrincipal = document.getElementById("personaje-descripcion");
const contextoPrincipal = document.getElementById("personaje-contexto");

const rutaPrincipal = document.getElementById("personaje-ruta");
const contenedorDetalles = document.getElementById("personaje-detalles");
const mensajeError = document.getElementById("personaje-error");


// Obtener el ID desde la dirección de la página

const parametros = new URLSearchParams(window.location.search);
const idPersonaje = parametros.get("id");


// ==========================================
// RUTA DE LAS IMÁGENES
// ==========================================

function obtenerRutaImagen(nombreArchivo, personaje) {

    if (!nombreArchivo) {
        return "";
    }

    const carpeta = personaje.nombre.includes("Gojo")
        ? "gojo"
        : personaje.nombre.split(" ")[0].toLowerCase();

    return `../images/personajes/${carpeta}/${nombreArchivo}`;

}


// ==========================================
// CREAR TARJETAS DE INFORMACIÓN
// ==========================================

function crearTarjeta(titulo, descripcion, imagen, personaje) {

    const tarjeta = document.createElement("article");
    tarjeta.className = imagen
    ? "personaje-info-card personaje-info-card--con-imagen"
    : "personaje-info-card";

    // Imagen, si existe

    if (imagen) {

        const img = document.createElement("img");

        img.src = obtenerRutaImagen(imagen, personaje);
        img.alt = titulo;

        img.onerror = function () {
            this.hidden = true;
        };

        tarjeta.appendChild(img);

    }

    // Título

    const subtitulo = document.createElement("h4");
    subtitulo.textContent = titulo;

    tarjeta.appendChild(subtitulo);

    // Descripción

    if (descripcion) {

        const parrafo = document.createElement("p");
        parrafo.textContent = descripcion;

        tarjeta.appendChild(parrafo);

    }

    return tarjeta;

}


// ==========================================
// MOSTRAR CARACTERÍSTICAS FÍSICAS
// ==========================================

function mostrarCaracteristicas(caracteristicas, personaje, contenedor) {

    const seccion = document.createElement("section");
    seccion.className = "personaje-subseccion";

    const titulo = document.createElement("h4");
    titulo.textContent = "Características físicas";

    seccion.appendChild(titulo);

    const grid = document.createElement("div");
    grid.className = "personaje-caracteristicas__grid";

    Object.entries(caracteristicas).forEach(([nombre, dato]) => {

        const tarjeta = crearTarjeta(
            nombre.charAt(0).toUpperCase() + nombre.slice(1),
            dato.descripcion,
            dato.imagen,
            personaje
        );

        grid.appendChild(tarjeta);

    });

    seccion.appendChild(grid);
    contenedor.appendChild(seccion);

}


// ==========================================
// MOSTRAR VESTIMENTA Y ACCESORIOS
// ==========================================

function mostrarVestimenta(datos, personaje, contenedor) {

    const seccion = document.createElement("section");
    seccion.className = "personaje-subseccion";

    const titulo = document.createElement("h4");
    titulo.textContent = "Vestimenta y accesorios";

    seccion.appendChild(titulo);

    const grid = document.createElement("div");
    grid.className = "personaje-vestimenta__grid";

    Object.entries(datos).forEach(([categoria, elementos]) => {

        elementos.forEach(elemento => {

            const tarjeta = crearTarjeta(
                elemento.nombre || categoria,
                elemento.descripcion,
                elemento.imagen,
                personaje
            );

            grid.appendChild(tarjeta);

        });

    });

    seccion.appendChild(grid);
    contenedor.appendChild(seccion);

}


// ==========================================
// MOSTRAR EXPRESIONES
// ==========================================

function mostrarExpresiones(expresiones, personaje, contenedor) {

    const seccion = document.createElement("section");
    seccion.className = "personaje-subseccion";

    const titulo = document.createElement("h4");
    titulo.textContent = "Expresiones características";

    seccion.appendChild(titulo);

    const grid = document.createElement("div");
    grid.className = "personaje-expresiones__grid";

    expresiones.forEach(expresion => {

        const tarjeta = crearTarjeta(
            expresion.nombre,
            expresion.descripcion,
            expresion.imagen,
            personaje
        );

        grid.appendChild(tarjeta);

    });

    seccion.appendChild(grid);
    contenedor.appendChild(seccion);

}


// ==========================================
// MOSTRAR UNA APARIENCIA
// ==========================================

function mostrarApariencia(apariencia, personaje) {

    const seccion = document.createElement("article");
    seccion.className = "personaje-apariencia";

    // Nombre de la etapa

    const titulo = document.createElement("h3");
    titulo.textContent = apariencia.nombre;

    seccion.appendChild(titulo);

    // Obra correspondiente

    const obra = document.createElement("p");
    obra.className = "personaje-apariencia__obra";
    obra.textContent = apariencia.obra;

    seccion.appendChild(obra);

    // Imagen principal de la etapa

    const contenedorImagen = document.createElement("div");
    contenedorImagen.className = "personaje-apariencia__imagen";

    const imagen = document.createElement("img");

    imagen.src = obtenerRutaImagen(apariencia.imagen, personaje);
    imagen.alt = apariencia.nombre;

    imagen.onerror = function () {
        this.hidden = true;
    };

    contenedorImagen.appendChild(imagen);
    seccion.appendChild(contenedorImagen);

    // Descripción

    const descripcion = document.createElement("p");
    descripcion.className = "personaje-apariencia__descripcion";
    descripcion.textContent = apariencia.descripcion;

    seccion.appendChild(descripcion);


    // Características físicas

    mostrarCaracteristicas(
        apariencia.caracteristicas_fisicas,
        personaje,
        seccion
    );


    // Vestimenta y accesorios

    mostrarVestimenta(
        apariencia.vestimenta_accesorios,
        personaje,
        seccion
    );


    // Personalidad y comportamiento

    const personalidad = document.createElement("section");
    personalidad.className = "personaje-subseccion";

    const tituloPersonalidad = document.createElement("h4");
    tituloPersonalidad.textContent = "Personalidad y comportamiento";

    personalidad.appendChild(tituloPersonalidad);

    const tarjetaPersonalidad = crearTarjeta(
        "Personalidad",
        apariencia.personalidad_comportamiento,
        null,
        personaje
    );

    personalidad.appendChild(tarjetaPersonalidad);

    seccion.appendChild(personalidad);


    // Interpretación para cosplay

    const interpretacion = document.createElement("section");
    interpretacion.className = "personaje-subseccion";

    const tituloInterpretacion = document.createElement("h4");
    tituloInterpretacion.textContent = "Interpretación para cosplay";

    interpretacion.appendChild(tituloInterpretacion);

    const tarjetaInterpretacion = crearTarjeta(
        "Cómo representarlo",
        apariencia.interpretacion,
        null,
        personaje
    );

    interpretacion.appendChild(tarjetaInterpretacion);

    seccion.appendChild(interpretacion);


    // Expresiones

    mostrarExpresiones(
        apariencia.expresiones,
        personaje,
        seccion
    );

    return seccion;

}


// ==========================================
// MOSTRAR TODA LA INFORMACIÓN DEL PERSONAJE
// ==========================================

function mostrarPersonaje(personaje) {

    document.title = `${personaje.nombre} | COSPACE`;

    // Información principal

    nombrePrincipal.textContent = personaje.nombre;

    obrasPrincipal.textContent = personaje.obras.join(" · ");

    rutaPrincipal.textContent = personaje.nombre;


    // Tarjeta de introducción

    imagenPrincipal.src = obtenerRutaImagen(
        personaje.imagen,
        personaje
    );

    imagenPrincipal.alt = personaje.nombre;

    imagenPrincipal.onerror = function () {
        this.hidden = true;
    };

    nombreCard.textContent = personaje.nombre;

    obrasCard.textContent = personaje.tipo_obra;


    // Historia y contexto

    descripcionPrincipal.textContent =
        personaje.detalle.introduccion.historia;

    contextoPrincipal.textContent =
        personaje.detalle.introduccion.contexto_motivaciones;


    // Apariencias

    contenedorDetalles.innerHTML = "";

    personaje.detalle.apariencias.forEach(apariencia => {

        const elemento = mostrarApariencia(apariencia, personaje);

        contenedorDetalles.appendChild(elemento);

    });

}


// ==========================================
// CARGAR LOS DATOS DEL JSON
// ==========================================

async function cargarPersonaje() {

    try {

        const respuesta = await fetch("../data/personajes.json");

        if (!respuesta.ok) {
            throw new Error("No se pudo cargar personajes.json");
        }

        const datos = await respuesta.json();

        const personaje = datos.personajes.find(
            elemento => String(elemento.id) === idPersonaje
        );

        if (!personaje) {
            throw new Error("No se encontró el personaje solicitado");
        }

        mostrarPersonaje(personaje);

    } catch (error) {

        console.error("Error al cargar el personaje:", error);

        nombrePrincipal.textContent = "Personaje no encontrado";

        if (mensajeError) {
            mensajeError.textContent =
                "No pudimos cargar la información del personaje. Vuelve a la sección de personajes e inténtalo nuevamente.";

            mensajeError.hidden = false;
        }

    }

}


// Ejecutar

cargarPersonaje();
