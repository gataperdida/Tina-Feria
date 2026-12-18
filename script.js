


const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Cerrar menú" : "Abrir menú"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    

    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Abrir menú");
            menuToggle.textContent = "☰";

        });

    });

}




const registrationForm = document.querySelector("#registration-form");

if (registrationForm) {

    registrationForm.addEventListener("submit", function(event) {

       
        event.preventDefault();

        
        if (!registrationForm.reportValidity()) {
            return;
        }

        const nombre = document.querySelector("#nombre").value.trim();

        const actividad = document.querySelector("#actividad").value;

        const confirmation = document.querySelector("#confirmation");

        confirmation.textContent =
            "¡Inscripción exitosa, " + nombre +
            "! Tu participación en " + actividad +
            " ha sido registrada de manera simulada.";

        confirmation.classList.add("show");

       
        registrationForm.reset();

    });

}
