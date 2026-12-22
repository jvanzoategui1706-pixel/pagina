/* =========================================================
   NEXORA - Funciones del sitio
   (El menú hamburguesa ahora lo maneja Bootstrap)
   1. Cerrar el menú al tocar un enlace (celular)
   2. Botón "volver arriba"
   3. Contador de cifras
   4. Animación al aparecer las tarjetas
   5. Validación del formulario de contacto
   6. Año actual en el pie de página
   ========================================================= */

/* ---------- 1. Cerrar el menú al tocar un enlace ---------- */
const navMenu = document.getElementById("navMenu");

document.querySelectorAll("#navMenu a").forEach(function (enlace) {
  enlace.addEventListener("click", function () {
    if (navMenu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
    }
  });
});

/* ---------- 2. Botón volver arriba ---------- */
const botonArriba = document.getElementById("arriba");

window.addEventListener("scroll", function () {
  if (window.scrollY > 400) {
    botonArriba.classList.add("mostrar");
  } else {
    botonArriba.classList.remove("mostrar");
  }
});

/* ---------- 3. Contador de cifras ---------- */
// Sube cada número desde 0 hasta el valor de data-numero
function animarNumero(elemento) {
  const final = Number(elemento.dataset.numero);
  let actual = 0;
  const paso = Math.ceil(final / 40);

  const intervalo = setInterval(function () {
    actual += paso;
    if (actual >= final) {
      actual = final;
      clearInterval(intervalo);
    }
    elemento.textContent = actual;
  }, 30);
}

/* ---------- 4. Animación al aparecer ---------- */
const animados = document.querySelectorAll(".tarjeta, .ventaja, .paso");
animados.forEach(function (el) {
  el.classList.add("oculto");
});

// IntersectionObserver detecta cuándo un elemento entra en pantalla
const observador = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (entrada) {
    if (entrada.isIntersecting) {
      const el = entrada.target;

      if (el.dataset.numero) {
        animarNumero(el);
      } else {
        el.classList.add("visible");
      }
      observador.unobserve(el); // Solo se anima una vez
    }
  });
}, { threshold: 0.2 });

animados.forEach(function (el) { observador.observe(el); });
document.querySelectorAll("[data-numero]").forEach(function (el) {
  observador.observe(el);
});

/* ---------- 5. Validación del formulario ---------- */
// Usa las clases de Bootstrap: "is-invalid" pinta el campo en rojo
// y muestra el texto de "invalid-feedback" que está debajo.
const formulario = document.getElementById("formulario");
const formExito = document.getElementById("formExito");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // Evita que la página se recargue

  const nombre = document.getElementById("nombre");
  const correo = document.getElementById("correo");
  const servicio = document.getElementById("servicio");
  const mensaje = document.getElementById("mensaje");

  const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let hayError = false;

  // Revisa que ningún campo esté vacío
  [nombre, servicio, mensaje].forEach(function (campo) {
    if (campo.value.trim() === "") {
      campo.classList.add("is-invalid");
      hayError = true;
    } else {
      campo.classList.remove("is-invalid");
    }
  });

  // Revisa que el correo tenga formato válido
  if (!formatoCorreo.test(correo.value.trim())) {
    correo.classList.add("is-invalid");
    hayError = true;
  } else {
    correo.classList.remove("is-invalid");
  }

  if (hayError) {
    formExito.classList.add("d-none");
    return;
  }

  // Todo correcto
  formExito.textContent = "¡Gracias, " + nombre.value.trim() + "! Te contactaremos pronto.";
  formExito.classList.remove("d-none");
  formulario.reset();
});

/* ---------- 6. Año actual ---------- */
document.getElementById("anio").textContent = new Date().getFullYear();
