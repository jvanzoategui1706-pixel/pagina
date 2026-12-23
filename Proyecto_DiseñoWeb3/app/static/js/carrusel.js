// =====================================================================
// NEXORA - Carrusel de fotos de la página de inicio
// Basado en la guía (Paso 13): carrusel automático y manual.
// Mejoras: se pausa con el mouse encima y respeta "reducir movimiento".
// =====================================================================

const carrusel = document.getElementById("carrusel-portada");

if (carrusel) {
    const slides = carrusel.querySelectorAll(".slide");
    const puntos = carrusel.querySelectorAll(".punto");
    const btnPrev = document.getElementById("btn-prev");
    const btnNext = document.getElementById("btn-next");

    let slideActual = 0;
    let intervalo;
    let mouseEncima = false;

    // Si la persona pidió menos animaciones en su sistema, no avanza solo
    const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Función para mostrar un slide específico
    function mostrarSlide(indice) {
        // Quitar clase active de todos
        slides.forEach((slide) => slide.classList.remove("active"));
        puntos.forEach((punto) => {
            punto.classList.remove("active");
            punto.removeAttribute("aria-current");
        });

        // Agregar clase active al slide y punto actual
        slides[indice].classList.add("active");
        puntos[indice].classList.add("active");
        puntos[indice].setAttribute("aria-current", "true");
        slideActual = indice;
    }

    // Función para avanzar al siguiente slide
    function siguienteSlide() {
        slideActual = (slideActual + 1) % slides.length;
        mostrarSlide(slideActual);
    }

    // Función para retroceder al slide anterior
    function anteriorSlide() {
        slideActual = (slideActual - 1 + slides.length) % slides.length;
        mostrarSlide(slideActual);
    }

    // Carrusel automático cada 4 segundos
    function iniciarIntervalo() {
        clearInterval(intervalo);  // evita que queden dos temporizadores a la vez
        if (!reducirMovimiento && !mouseEncima) {
            intervalo = setInterval(siguienteSlide, 4000);
        }
    }

    function detenerIntervalo() {
        clearInterval(intervalo);
    }

    function reiniciarIntervalo() {
        detenerIntervalo();
        iniciarIntervalo();
    }

    // Eventos de botones
    btnNext.addEventListener("click", () => {
        siguienteSlide();
        reiniciarIntervalo();
    });

    btnPrev.addEventListener("click", () => {
        anteriorSlide();
        reiniciarIntervalo();
    });

    // Eventos de puntos indicadores
    puntos.forEach((punto, indice) => {
        punto.addEventListener("click", () => {
            mostrarSlide(indice);
            reiniciarIntervalo();
        });
    });

    // Pausa mientras el mouse está encima (para poder leer y hacer clic)
    carrusel.addEventListener("mouseenter", () => {
        mouseEncima = true;
        detenerIntervalo();
    });
    carrusel.addEventListener("mouseleave", () => {
        mouseEncima = false;
        iniciarIntervalo();
    });

    // Iniciar carrusel automático
    iniciarIntervalo();
}
