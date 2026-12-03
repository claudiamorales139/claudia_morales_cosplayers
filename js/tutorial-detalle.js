
// ========================================
// CARGAR DETALLE DEL TUTORIAL
// ========================================

// Obtener los elementos del HTML
const tituloTutorial = document.querySelector(".tutorial-detail-title");
const etiquetaDificultad = document.querySelector(".tutorial-label--difficulty");
const etiquetaCategoria = document.querySelector(".tutorial-label--category");

const categoriaMiga = document.querySelector(".tutorial-breadcrumb__category");
const ultimaMiga = document.querySelector(".tutorial-breadcrumb [aria-current='page']");
const imagenTutorial = document.querySelector(".tutorial-overview__image");
const descripcionTutorial = document.querySelector(".tutorial-overview__description p");

const listaMateriales = document.querySelector(".tutorial-overview__materials ul");

const listaProcedimiento = document.getElementById("procedimiento-lista");
const plantillaProcedimiento = document.getElementById("procedimiento-template");

const listaRecomendaciones = document.querySelector(".tutorial-recommendations ul");

const plataformaFuente = document.querySelector(".tutorial-source__platform");
const enlaceFuente = document.querySelector(".tutorial-source__link");

// Obtener el slug de la dirección de la página
const parametros = new URLSearchParams(window.location.search);
const slugTutorial = parametros.get("slug");


// ========================================
// CARGAR INFORMACIÓN DESDE EL JSON
// ========================================

async function cargarDetalleTutorial() {

    try {

        // Obtener los datos del archivo JSON
        const respuesta = await fetch("../data/tutoriales.json");

        if (!respuesta.ok) {
            throw new Error("No se pudo cargar el archivo JSON");
        }

        const datos = await respuesta.json();

        // Buscar el tutorial que corresponde al slug de la URL
        const tutorial = datos.tutoriales.find(
            elemento => elemento.slug === slugTutorial
        );

        // Comprobar que el tutorial exista
        if (!tutorial) {
            throw new Error("No se encontró el tutorial solicitado");
        }


        // ========================================
        // INFORMACIÓN GENERAL
        // ========================================

        tituloTutorial.textContent = tutorial.titulo;

        document.title = `${tutorial.titulo} | COSPACE`;

        // Mostrar dificultad
        etiquetaDificultad.textContent =
            tutorial.dificultad.charAt(0).toUpperCase()
            + tutorial.dificultad.slice(1);

        // Mostrar categoría
        etiquetaCategoria.textContent =
            tutorial.categoria.charAt(0).toUpperCase()
            + tutorial.categoria.slice(1);

        // Actualizar las migas de pan
        const nombreCategoria = tutorial.categoria.charAt(0).toUpperCase()
            + tutorial.categoria.slice(1);

        categoriaMiga.textContent = nombreCategoria;
        categoriaMiga.href = `categoria-tutoriales.html?categoria=${tutorial.categoria}`;

        if (ultimaMiga) {
            ultimaMiga.textContent = tutorial.titulo;
        }


        // ========================================
        // IMAGEN Y DESCRIPCIÓN
        // ========================================

        // Construir la ruta de las imágenes
        const rutaImagenes =
            `../images/tutoriales/${tutorial.categoria}/${tutorial.slug}/`;

        imagenTutorial.src = rutaImagenes + tutorial.imagen;
        imagenTutorial.alt = tutorial.titulo;

        descripcionTutorial.textContent = tutorial.descripcion;


        // ========================================
        // MATERIALES
        // ========================================

        tutorial.materiales.forEach(material => {

            const elemento = document.createElement("li");

            elemento.textContent = material;

            listaMateriales.appendChild(elemento);

        });


        // ========================================
        // PROCEDIMIENTO
        // ========================================

        tutorial.procedimiento.forEach(paso => {

            // Copiar la plantilla de cada tarjeta
            const tarjeta = plantillaProcedimiento.content.cloneNode(true);

            // Obtener los elementos de la tarjeta
            const numero = tarjeta.querySelector(".procedure-card__number");
            const titulo = tarjeta.querySelector(".procedure-card__title");
            const descripcion = tarjeta.querySelector(".procedure-card__description");
            const imagen = tarjeta.querySelector(".procedure-card__image");

            // Colocar la información del paso
            numero.textContent = `Paso ${paso.paso}`;
            titulo.textContent = paso.titulo;
            descripcion.textContent = paso.descripcion;

            // Colocar la imagen correspondiente
            imagen.src = rutaImagenes + paso.imagen;
            imagen.alt = paso.titulo;

            // Añadir la tarjeta a la página
            listaProcedimiento.appendChild(tarjeta);

        });


        // ========================================
        // RECOMENDACIONES
        // ========================================

        tutorial.recomendaciones.forEach(recomendacion => {

            const elemento = document.createElement("li");

            elemento.textContent = recomendacion;

            listaRecomendaciones.appendChild(elemento);

        });


        // ========================================
        // FUENTE ORIGINAL
        // ========================================

        // Mostrar plataforma y creador
        plataformaFuente.textContent =
            `${tutorial.fuente.plataforma} — ${tutorial.fuente.creador}`;

        // Colocar el enlace original
        enlaceFuente.href = tutorial.fuente.url;


    } catch (error) {

        console.error("Error al cargar el tutorial:", error);

        tituloTutorial.textContent = "No se pudo cargar el tutorial";

    }

}


// ========================================
// EJECUTAR LA FUNCIÓN
// ========================================

cargarDetalleTutorial();
