// ========================================
// IDENTIFICAR EL EVENTO
// ========================================

const parametros = new URLSearchParams(window.location.search);
const idEvento = parametros.get("id");


// ========================================
// ELEMENTOS HTML
// ========================================

const detalle = document.getElementById("evento-detalle");
const mensaje = document.getElementById("evento-mensaje");

const imagen = document.getElementById("evento-imagen");
const nombre = document.getElementById("evento-nombre");
const descripcion = document.getElementById("evento-descripcion");

const fecha = document.getElementById("evento-fecha");
const horario = document.getElementById("evento-horario");

const organizador = document.getElementById("evento-organizador");
const redes = document.getElementById("evento-redes");

const lugarNombre = document.getElementById("evento-lugar-nombre");
const direccion = document.getElementById("evento-direccion");
const ciudad = document.getElementById("evento-ciudad");

const enlaceMapa = document.getElementById("evento-mapa");
const croquisContenedor = document.getElementById("evento-croquis-contenedor");
const croquis = document.getElementById("evento-croquis");

const actividadesContenedor = document.getElementById("evento-actividades");
const programaContenedor = document.getElementById("evento-programa");

const seccionActividades = document.getElementById("seccion-actividades");
const seccionPrograma = document.getElementById("seccion-programa");

const seccionParticipacion = document.getElementById("seccion-participacion");
const concursosContenedor = document.getElementById("evento-concursos");


// ========================================
// FUNCIONES GENERALES
// ========================================

// Formatear fechas

function formatearFecha(fechaISO) {

    if (!fechaISO) {
        return "Fecha por confirmar";
    }

    const partes = fechaISO.split("-");

    if (partes.length !== 3) {
        return fechaISO;
    }

    const fechaEvento = new Date(
        Number(partes[0]),
        Number(partes[1]) - 1,
        Number(partes[2])
    );

    return fechaEvento.toLocaleDateString("es-BO", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

}


// Crear elementos HTML

function crearTexto(etiqueta, texto, clase = "") {

    const elemento = document.createElement(etiqueta);

    if (clase) {
        elemento.className = clase;
    }

    elemento.textContent = texto;

    return elemento;

}


// Comprobar si una URL es válida

function urlValida(valor) {

    if (
        typeof valor !== "string" ||
        !valor.trim() ||
        valor.trim().toLowerCase() === "null"
    ) {
        return false;
    }

    try {

        const url = new URL(valor);

        return (
            url.protocol === "http:" ||
            url.protocol === "https:"
        );

    } catch {

        return false;

    }

}


// ========================================
// REDES SOCIALES DEL ORGANIZADOR
// ========================================

function mostrarRedes(listaRedes) {

    redes.innerHTML = "";

    if (!Array.isArray(listaRedes) || listaRedes.length === 0) {

        redes.hidden = true;
        return;

    }

    listaRedes.forEach(red => {

        const enlace = document.createElement("a");

        enlace.classList.add("event-social");
        enlace.href = red.url;
        enlace.target = "_blank";
        enlace.rel = "noopener noreferrer";
        enlace.setAttribute("aria-label", red.nombre);
        enlace.title = red.nombre;

        const icono = document.createElement("img");

        icono.src = `../assets/icons/${red.icono}`;
        icono.alt = "";
        icono.classList.add("event-social__image");

        enlace.appendChild(icono);

        redes.appendChild(enlace);

    });

    redes.hidden = false;

}


// ========================================
// ACTIVIDADES DEL EVENTO
// ========================================

function mostrarActividades(actividades) {

    actividadesContenedor.replaceChildren();

    if (!Array.isArray(actividades) || actividades.length === 0) {

        seccionActividades.hidden = true;
        return;

    }

    actividades.forEach(actividad => {

        const elemento = document.createElement("article");

        elemento.className = "event-activity";

        elemento.appendChild(
            crearTexto("h3", actividad.nombre || "Actividad")
        );

        if (actividad.descripcion) {

            elemento.appendChild(
                crearTexto("p", actividad.descripcion)
            );

        }

        actividadesContenedor.appendChild(elemento);

    });

}


// ========================================
// CRONOGRAMA
// ========================================

function mostrarPrograma(programa) {

    programaContenedor.replaceChildren();

    if (!Array.isArray(programa) || programa.length === 0) {

        seccionPrograma.hidden = true;
        return;

    }

    programa.forEach(item => {

        const elemento = document.createElement("article");

        // Resaltar solamente las actividades de cosplay

        elemento.className = item.tipo === "cosplay"
            ? "event-schedule__item event-schedule__item--cosplay"
            : "event-schedule__item";

        elemento.appendChild(
            crearTexto(
                "span",
                item.hora || "Hora por confirmar",
                "event-schedule__time"
            )
        );

        elemento.appendChild(
            crearTexto(
                "h3",
                item.titulo || "Actividad",
                "event-schedule__title"
            )
        );

        if (item.descripcion) {

            elemento.appendChild(
                crearTexto("p", item.descripcion)
            );

        }

        programaContenedor.appendChild(elemento);

    });

}


// ========================================
// LISTAS DE INFORMACIÓN
// ========================================

function agregarLista(contenedor, titulo, elementos) {

    if (!Array.isArray(elementos) || elementos.length === 0) {
        return;
    }

    const grupo = document.createElement("div");

    grupo.className = "event-contest__group";

    grupo.appendChild(
        crearTexto("h4", titulo)
    );

    const lista = document.createElement("ul");

    elementos.forEach(texto => {

        lista.appendChild(
            crearTexto("li", texto)
        );

    });

    grupo.appendChild(lista);

    contenedor.appendChild(grupo);

}


// ========================================
// DETALLES DE CADA CONCURSO
// ========================================

function agregarDetalles(contenedor, concurso) {

    const detalles = document.createElement("details");

    detalles.className = "event-contest__details";

    const resumen = document.createElement("summary");

    resumen.textContent = "Ver detalles";

    detalles.appendChild(resumen);


    // Inscripción

    if (concurso.inscripcion) {

        const inscripcion = document.createElement("div");

        inscripcion.className = "event-contest__group";

        inscripcion.appendChild(
            crearTexto("h4", "Inscripción")
        );

        const datos = [];

        if (concurso.inscripcion.fecha) {

            datos.push(
                `Fecha: ${formatearFecha(concurso.inscripcion.fecha)}`
            );

        }

        if (concurso.inscripcion.horaLimite) {

            datos.push(
                `Hora límite: ${concurso.inscripcion.horaLimite}`
            );

        }

        if (concurso.inscripcion.horaConcurso) {

            datos.push(
                `Hora del concurso: ${concurso.inscripcion.horaConcurso}`
            );

        }

        if (concurso.inscripcion.lugar) {

            datos.push(
                `Lugar: ${concurso.inscripcion.lugar}`
            );

        }

        datos.forEach(texto => {

            inscripcion.appendChild(
                crearTexto("p", texto)
            );

        });

        detalles.appendChild(inscripcion);

    }


    // Requisitos, condiciones y categorías

    agregarLista(detalles, "Requisitos", concurso.requisitos);

    agregarLista(detalles, "Condiciones", concurso.condiciones);

    agregarLista(detalles, "Categorías", concurso.categorias);


    // Evaluación

    if (
        Array.isArray(concurso.evaluacion) &&
        concurso.evaluacion.length > 0
    ) {

        const evaluacion = document.createElement("div");

        evaluacion.className = "event-contest__group";

        evaluacion.appendChild(
            crearTexto("h4", "Evaluación")
        );

        const lista = document.createElement("ul");

        concurso.evaluacion.forEach(item => {

            lista.appendChild(
                crearTexto(
                    "li",
                    `${item.criterio}: ${item.porcentaje}%`
                )
            );

        });

        evaluacion.appendChild(lista);

        detalles.appendChild(evaluacion);

    }


    // Premios

    if (
        Array.isArray(concurso.premios) &&
        concurso.premios.length > 0
    ) {

        const premios = document.createElement("div");

        premios.className = "event-contest__group";

        premios.appendChild(
            crearTexto("h4", "Premios")
        );

        const lista = document.createElement("ul");

        concurso.premios.forEach(premio => {

            const puesto = premio.puesto
                ? `${premio.puesto}° lugar: `
                : "";

            lista.appendChild(
                crearTexto("li", `${puesto}${premio.descripcion}`)
            );

        });

        premios.appendChild(lista);

        detalles.appendChild(premios);

    }


    // Fecha de la final

    if (concurso.fechaFinal) {

        detalles.appendChild(
            crearTexto(
                "p",
                `Fecha de la final: ${formatearFecha(concurso.fechaFinal)}`,
                "event-contest__meta"
            )
        );

    }


    // Reglamento

    const urlReglamento = concurso.reglamento?.url;

    if (urlValida(urlReglamento)) {

        const enlace = document.createElement("a");

        enlace.className = "btn btn--yellow event-contest__regulation";

        enlace.href = urlReglamento;
        enlace.target = "_blank";
        enlace.rel = "noopener noreferrer";

        enlace.textContent = "Consultar reglamento";

        detalles.appendChild(enlace);

    }


    // Mostrar el desplegable solamente si tiene información

    if (detalles.children.length > 1) {

        contenedor.appendChild(detalles);

    }

}


// ========================================
// MOSTRAR CONCURSOS
// ========================================

function mostrarConcursos(concursos) {

    concursosContenedor.replaceChildren();

    if (!Array.isArray(concursos) || concursos.length === 0) {

        seccionParticipacion.hidden = true;
        return;

    }

    concursos.forEach(concurso => {

        const tarjeta = document.createElement("article");

        tarjeta.className = "event-contest";


        // Nombre del concurso

        tarjeta.appendChild(
            crearTexto(
                "h3",
                concurso.nombre || "Concurso",
                "event-contest__title"
            )
        );


        // Subtítulo

        if (concurso.subtitulo) {

            tarjeta.appendChild(
                crearTexto(
                    "p",
                    concurso.subtitulo,
                    "event-contest__subtitle"
                )
            );

        }


        // Descripción

        if (concurso.descripcion) {

            tarjeta.appendChild(
                crearTexto(
                    "p",
                    concurso.descripcion,
                    "event-contest__description"
                )
            );

        }


        // Información breve

        const datos = [];

        if (concurso.hora) {

            datos.push(`Hora: ${concurso.hora}`);

        } else if (concurso.inscripcion?.horaConcurso) {

            datos.push(
                `Hora: ${concurso.inscripcion.horaConcurso}`
            );

        }

        if (concurso.modalidad) {

            datos.push(`Modalidad: ${concurso.modalidad}`);

        }

        if (Number.isFinite(concurso.edadMinima)) {

            datos.push(
                `Edad mínima: ${concurso.edadMinima} años`
            );

        }

        if (concurso.costoInscripcion === 0) {

            datos.push("Inscripción gratuita");

        } else if (typeof concurso.costoInscripcion === "number") {

            datos.push(
                `Inscripción: Bs ${concurso.costoInscripcion}`
            );

        }

        if (datos.length > 0) {

            tarjeta.appendChild(
                crearTexto(
                    "p",
                    datos.join(" · "),
                    "event-contest__meta"
                )
            );

        }


        // Información desplegable

        agregarDetalles(tarjeta, concurso);


        // Agregar tarjeta al contenedor

        concursosContenedor.appendChild(tarjeta);

    });

    seccionParticipacion.hidden =
        concursosContenedor.children.length === 0;

}


// ========================================
// CARGAR INFORMACIÓN DEL EVENTO
// ========================================

fetch("../data/eventos.json")

    .then(response => {

        if (!response.ok) {

            throw new Error("No se pudo cargar el archivo JSON");

        }

        return response.json();

    })

    .then(data => {

        // Buscar evento por su identificador

        const evento = data.eventos?.find(
            elemento => elemento.id === idEvento
        );


        // Comprobar si existe

        if (!evento) {

            detalle.hidden = true;
            mensaje.hidden = false;

            return;

        }

        detalle.hidden = false;
        mensaje.hidden = true;


        // Imagen y nombre

        imagen.src = `../images/eventos/${evento.imagen}`;

        imagen.alt = `Imagen de ${evento.nombre || "el evento"}`;

        nombre.textContent = evento.nombre || "Evento";


        // Descripción

        descripcion.textContent = evento.descripcion || "";


        // Fecha y horario

        fecha.textContent = formatearFecha(evento.fecha);

        horario.textContent =
            evento.horario?.inicio && evento.horario?.fin
                ? `${evento.horario.inicio} a ${evento.horario.fin}`
                : "Horario por confirmar";


        // Organizador y redes sociales

        organizador.textContent =
            evento.organizador?.nombre || "Organizador por confirmar";

        mostrarRedes(evento.organizador?.redes);


        // Ubicación

        const lugar = evento.lugar || {};

        lugarNombre.textContent =
            lugar.nombre || "Lugar por confirmar";

        direccion.textContent = lugar.direccion || "";

        ciudad.textContent = lugar.ciudad || "";


        // Google Maps

        if (urlValida(lugar.mapa)) {

            enlaceMapa.href = lugar.mapa;
            enlaceMapa.hidden = false;

        } else {

            enlaceMapa.hidden = true;

        }


        // Croquis

        if (lugar.croquis) {

            croquis.src = `../images/eventos/${lugar.croquis}`;

            croquisContenedor.hidden = false;

        } else {

            croquisContenedor.hidden = true;

        }


        // Actividades, cronograma y concursos

        mostrarActividades(evento.actividades);

        mostrarPrograma(evento.programa);

        mostrarConcursos(evento.participacion?.concursos);

    })

    .catch(error => {

        console.error("Error al cargar el evento:", error);

        detalle.hidden = true;
        mensaje.hidden = false;

    });