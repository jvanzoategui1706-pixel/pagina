// ===== 1. Inscripción a cursos =====
let cantidad = 0; // cuántas inscripciones se hicieron
let total = 0;    // suma de los precios

const zonaAlerta = document.getElementById("zonaAlerta");
const botones = document.querySelectorAll(".btn-inscribir");

function mostrarAlerta(curso, precio) {
  zonaAlerta.innerHTML = `
    <div class="alert alert-success alert-dismissible">
      <strong>Te inscribiste en ${curso}</strong><br>
      Precio: Bs ${precio}<br>
      Cursos acumulados: ${cantidad}<br>
      Total acumulado: Bs ${total}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
    </div>`;
}

function marcarInscrito(boton) {
  boton.textContent = "Inscrito";
  boton.classList.replace("btn-primary", "btn-success");
  boton.disabled = true; // evita un doble clic por error

  // Después de 2 segundos el botón vuelve a su estado normal
  setTimeout(() => {
    boton.textContent = "Inscribirse";
    boton.classList.replace("btn-success", "btn-primary");
    boton.disabled = false;
  }, 2000);
}

botones.forEach((boton) => {
  boton.addEventListener("click", () => {
    const curso = boton.dataset.curso;           // lee data-curso
    const precio = Number(boton.dataset.precio); // lee data-precio y lo vuelve número

    cantidad++;
    total += precio;

    mostrarAlerta(curso, precio);
    marcarInscrito(boton);
  });
});

// ===== 2. Botón para pausar el carousel =====
const carouselElemento = document.getElementById("carouselCursos");
const btnPausa = document.getElementById("btnPausa");
let pausado = false;

btnPausa.addEventListener("click", () => {
  pausado = !pausado;

  // Se detiene el carousel actual y se crea otro con la nueva configuración
  const actual = bootstrap.Carousel.getOrCreateInstance(carouselElemento);
  actual.pause();
  actual.dispose();
  new bootstrap.Carousel(carouselElemento, { ride: pausado ? false : "carousel" });

  btnPausa.textContent = pausado ? "Reanudar" : "Pausar";
});

// ===== 3. Cerrar el menú móvil al elegir una opción =====
const menu = document.getElementById("menuPrincipal");

document.querySelectorAll(".dropdown-item").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});
