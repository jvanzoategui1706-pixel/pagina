// =========================================================
// EduOnline - lógica de la página. Usa "cursos" y "planes" de js/cursos.js
// Cada curso se agrega una sola vez; lo que puede cambiar es su plan.
// =========================================================

// ===== 1. Estado =====
let carrito = [];       // objetos { id, plan }
let cursoActual = null; // curso abierto en el modal

const porId = (id) => document.getElementById(id);
const buscarCurso = (id) => cursos.find((curso) => curso.id === id);
const buscarEnCarrito = (id) => carrito.find((item) => item.id === id);
const precioDe = (item) => buscarCurso(item.id).precios[item.plan];
const calcularTotal = () => carrito.reduce((suma, item) => suma + precioDe(item), 0);

// ===== 2. Alerta de inscripción =====
let temporizador;

function mostrarAlerta(titulo, detalle) {
  porId("zonaAlerta").innerHTML = `
    <div class="alert alert-success alert-dismissible">
      <strong>${titulo}</strong><br>
      ${detalle}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
    </div>`;
  clearTimeout(temporizador);
  temporizador = setTimeout(() => { porId("zonaAlerta").innerHTML = ""; }, 6000);
}

// ===== 3. Agregar y quitar cursos =====
function inscribir(id, plan) {
  const curso = buscarCurso(id);
  const existente = buscarEnCarrito(id);

  if (existente) {
    existente.plan = plan;          // ya estaba: solo cambia de plan
  } else {
    carrito.push({ id, plan });
  }
  actualizarCarrito();

  mostrarAlerta(`Te inscribiste en ${curso.nombre}`, `
    ${planes[plan].nombre}: Bs ${curso.precios[plan]}<br>
    Cursos acumulados: ${carrito.length}<br>
    Total acumulado: Bs ${calcularTotal()}`);
}

function quitar(id) {
  carrito = carrito.filter((item) => item.id !== id);
  actualizarCarrito();
}

// ===== 4. Botón "Inscribirse" de las tarjetas (agrega el Plan Básico) =====
function marcarInscrito(boton) {
  boton.textContent = "Inscrito";
  boton.classList.replace("btn-primary", "btn-success");
  boton.disabled = true; // evita un doble clic por error

  setTimeout(() => {
    boton.textContent = "Inscribirse";
    boton.classList.replace("btn-success", "btn-primary");
    boton.disabled = false;
  }, 2000);
}

document.querySelectorAll(".btn-inscribir").forEach((boton) => {
  boton.addEventListener("click", () => {
    const id = boton.dataset.id;
    if (buscarEnCarrito(id)) {
      mostrarAlerta("Este curso ya está en tu carrito", "Abre los detalles del curso si quieres cambiar de plan.");
      return;
    }
    inscribir(id, "basico");
    marcarInscrito(boton);
  });
});

// Los precios de las tarjetas salen de cursos.js
document.querySelectorAll("[data-precio-de]").forEach((elemento) => {
  elemento.textContent = `Bs ${buscarCurso(elemento.dataset.precioDe).precios.basico}`;
});

// ===== 5. Modal de detalles (uno solo para todos los cursos) =====
const modal = new bootstrap.Modal(porId("modalCurso"));
const planElegido = () => document.querySelector('input[name="plan"]:checked').value;

function abrirDetalle(id) {
  cursoActual = buscarCurso(id);
  const enCarrito = buscarEnCarrito(id);

  porId("modalImagen").src = cursoActual.imagen;
  porId("modalTitulo").textContent = cursoActual.nombre;
  porId("modalDescripcion").textContent = cursoActual.descripcion;
  porId("modalDuracion").textContent = cursoActual.duracion;
  porId("modalRequisitos").textContent = cursoActual.requisitos;
  porId("modalProyecto").textContent = cursoActual.proyecto;
  porId("modalBadges").innerHTML = `
    <span class="badge nivel-${cursoActual.nivel.toLowerCase()}">${cursoActual.nivel}</span>
    <span class="badge categoria">${cursoActual.categoria}</span>`;
  porId("modalTemas").innerHTML = cursoActual.temas.map((tema) => `<li>${tema}</li>`).join("");

  pintarPlanes(enCarrito ? enCarrito.plan : "basico");
  actualizarBotonModal();
  modal.show();
}

function pintarPlanes(seleccionado) {
  porId("opcionesPlan").innerHTML = Object.keys(planes).map((clave) => `
    <div class="col-md-6">
      <input type="radio" class="btn-check" name="plan" id="plan-${clave}" value="${clave}" ${clave === seleccionado ? "checked" : ""}>
      <label class="opcion-plan" for="plan-${clave}">
        <span class="nombre-plan">${planes[clave].nombre} <i class="bi bi-check-circle-fill" aria-hidden="true"></i></span>
        <span class="precio d-block">Bs ${cursoActual.precios[clave]}</span>
        ${planes[clave].incluye.map((texto) => `<span class="d-block"><i class="bi bi-check2" aria-hidden="true"></i> ${texto}</span>`).join("")}
      </label>
    </div>`).join("");
}

// El botón cambia según lo que ya hay en el carrito
function actualizarBotonModal() {
  if (!cursoActual) return;
  const boton = porId("btnModal");
  const item = buscarEnCarrito(cursoActual.id);
  const plan = planElegido();

  porId("modalPrecio").textContent = `Bs ${cursoActual.precios[plan]}`;
  boton.className = "btn btn-primary";
  if (!item) {
    boton.textContent = "Inscribirse";
  } else if (item.plan !== plan) {
    boton.textContent = `Cambiar a ${planes[plan].nombre}`;
  } else {
    boton.textContent = "Quitar del carrito";
    boton.className = "btn btn-outline-danger";
  }
}

document.querySelectorAll("[data-detalle]").forEach((elemento) => {
  elemento.addEventListener("click", () => abrirDetalle(elemento.dataset.detalle));
});

porId("opcionesPlan").addEventListener("change", actualizarBotonModal);

porId("btnModal").addEventListener("click", () => {
  const item = buscarEnCarrito(cursoActual.id);
  if (item && item.plan === planElegido()) {
    quitar(cursoActual.id);
  } else {
    inscribir(cursoActual.id, planElegido());
    modal.hide(); // cierra el modal para que se vea la alerta
  }
});

// ===== 6. Carrito lateral: se redibuja después de cada cambio =====
function actualizarCarrito() {
  const vacio = carrito.length === 0;

  porId("contadorCarrito").textContent = carrito.length;
  porId("carritoVacio").classList.toggle("d-none", !vacio);
  porId("pieCarrito").classList.toggle("d-none", vacio);
  porId("totalCarrito").textContent = `Bs ${calcularTotal()}`;

  porId("listaCarrito").innerHTML = carrito.map((item) => {
    const curso = buscarCurso(item.id);
    return `
      <li class="item-carrito">
        <img src="${curso.imagen}" width="80" height="60" alt="">
        <div class="flex-grow-1">
          <strong class="d-block">${curso.nombre}</strong>
          ${planes[item.plan].nombre}<br>
          <strong>Bs ${precioDe(item)}</strong>
        </div>
        <button type="button" class="btn btn-sm btn-outline-danger align-self-center" data-quitar="${item.id}" aria-label="Quitar ${curso.nombre}">
          <i class="bi bi-trash3" aria-hidden="true"></i>
        </button>
      </li>`;
  }).join("");

  // Etiqueta "En tu carrito" sobre las tarjetas
  document.querySelectorAll("[data-en-carrito]").forEach((etiqueta) => {
    etiqueta.classList.toggle("d-none", !buscarEnCarrito(etiqueta.dataset.enCarrito));
  });

  actualizarBotonModal();
}

// Un solo evento para todos los botones de quitar (delegación de eventos)
porId("listaCarrito").addEventListener("click", (evento) => {
  const boton = evento.target.closest("[data-quitar]");
  if (boton) quitar(boton.dataset.quitar);
});

// Al abrir el carrito se borra la alerta para que no tape el total
porId("panelCarrito").addEventListener("show.bs.offcanvas", () => {
  porId("zonaAlerta").innerHTML = "";
});

porId("btnVaciar").addEventListener("click", () => {
  carrito = [];
  actualizarCarrito();
});

porId("btnFinalizar").addEventListener("click", () => {
  mostrarAlerta("Inscripción simulada completada", `Cursos: ${carrito.length}<br>Total: Bs ${calcularTotal()}`);
  carrito = [];
  actualizarCarrito();
  bootstrap.Offcanvas.getInstance(porId("panelCarrito")).hide();
});

// ===== 7. Botón para pausar el carousel =====
const carouselElemento = porId("carouselCursos");
const btnPausa = porId("btnPausa");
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

// ===== 8. Cerrar el menú móvil al elegir una opción =====
const menu = porId("menuPrincipal");

document.querySelectorAll(".dropdown-item").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});
