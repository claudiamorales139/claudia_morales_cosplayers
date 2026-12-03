
// ========================================
// MENÚ HAMBURGUESA
// ========================================

// Obtener los elementos del HTML
const botonMenu = document.querySelector(".menu-toggle");
const panelMenu = document.querySelector(".menu-panel");

// Comprobar que los elementos existen
if (botonMenu && panelMenu) {

    // Abrir o cerrar el menú al pulsar el botón
    botonMenu.addEventListener("click", () => {

        const menuAbierto = botonMenu.getAttribute("aria-expanded") === "true";

        // Cambiar el estado del menú
        panelMenu.hidden = menuAbierto;

        if (menuAbierto) {
            panelMenu.classList.remove("is-open");
        } else {
            panelMenu.classList.add("is-open");
        }

        // Actualizar el estado del botón
        botonMenu.setAttribute("aria-expanded", String(!menuAbierto));

        botonMenu.setAttribute(
            "aria-label",
            menuAbierto ? "Abrir menú de navegación" : "Cerrar menú de navegación"
        );

    });

    // Cerrar el menú al seleccionar una opción
    panelMenu.querySelectorAll("a").forEach(enlace => {

        enlace.addEventListener("click", () => {

            panelMenu.hidden = true;
            panelMenu.classList.remove("is-open");

            botonMenu.setAttribute("aria-expanded", "false");
            botonMenu.setAttribute("aria-label", "Abrir menú de navegación");

        });

    });

}
