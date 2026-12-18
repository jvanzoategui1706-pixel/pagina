// =========================================================
// GameStore - lógica del modal de detalles y del carrito
// Usa el array "productos" definido en js/productos.js
//
// Flujo:
//   1. Clic en la tarjeta (imagen o "Comprar") -> abre el modal con los detalles
//   2. En el modal eliges la edición: Estándar o Premium
//   3. "Agregar al carrito" -> alerta + botón verde "Agregado"
//      Si esa edición ya está en el carrito, el botón cambia a "Quitar del carrito"
//   4. El carrito lateral (offcanvas) se actualiza al instante:
//      contador, lista, cantidades y total, sin recargar la página
// =========================================================

// ---------- Estado ----------
// El carrito es un array de objetos: { id, nombre, edicion, precio, cantidad }
let carrito = [];
let productoActual = null;     // juego abierto en el modal
let edicionActual = 'estandar'; // edición elegida en el modal
let mostrandoAgregado = false;  // true mientras el botón dice "Agregado"

const NOMBRE_EDICION = { estandar: 'Edición Estándar', premium: 'Edición Premium' };

// ---------- Utilidades ----------
function formatoBs(monto) {
  return 'Bs. ' + monto.toLocaleString('es-BO');
}

function buscarProducto(id) {
  return productos.find(function (p) { return p.id === id; });
}

function buscarEnCarrito(id, edicion) {
  return carrito.find(function (item) { return item.id === id && item.edicion === edicion; });
}

function cantidadTotal() {
  return carrito.reduce(function (suma, item) { return suma + item.cantidad; }, 0);
}

function montoTotal() {
  return carrito.reduce(function (suma, item) { return suma + item.precio * item.cantidad; }, 0);
}

// ---------- 1. Precios "Desde" en las tarjetas ----------
document.querySelectorAll('[data-precio-desde]').forEach(function (el) {
  const producto = buscarProducto(el.dataset.precioDesde);
  el.textContent = 'Desde ' + formatoBs(producto.versiones.estandar.precio);
});

// ---------- 2. Modal de detalles ----------
const modalJuego = new bootstrap.Modal(document.getElementById('modalJuego'));
const btnAgregar = document.getElementById('btnAgregar');

document.querySelectorAll('[data-abrir-detalle]').forEach(function (el) {
  el.addEventListener('click', function () {
    abrirDetalle(el.dataset.abrirDetalle);
  });
});

function abrirDetalle(id) {
  productoActual = buscarProducto(id);
  edicionActual = 'estandar';

  const imagen = document.getElementById('modalImagen');
  imagen.src = productoActual.imagen;
  imagen.alt = productoActual.nombre;
  imagen.style.objectPosition = productoActual.posicionImagen;

  document.getElementById('modalTitulo').textContent = productoActual.nombre;
  document.getElementById('modalDescripcion').textContent = productoActual.descripcion;
  document.getElementById('modalDesarrollador').textContent = productoActual.desarrollador;
  document.getElementById('modalLanzamiento').textContent = productoActual.lanzamiento;
  document.getElementById('modalClasificacion').textContent = productoActual.clasificacion;
  document.getElementById('modalJugadores').textContent = productoActual.jugadores;

  // Badges: género + plataformas
  const badges = document.getElementById('modalBadges');
  badges.innerHTML = '<span class="badge bg-morado">' + productoActual.genero + '</span> ' +
    productoActual.plataformas.map(function (p) {
      return '<span class="badge text-bg-secondary">' + p + '</span>';
    }).join(' ');

  pintarEdiciones();
  actualizarBotonModal();
  modalJuego.show();
}

// Dibuja las dos opciones de edición (Estándar / Premium)
function pintarEdiciones() {
  const contenedor = document.getElementById('opcionesEdicion');
  contenedor.innerHTML = '';

  ['estandar', 'premium'].forEach(function (clave) {
    const version = productoActual.versiones[clave];
    const col = document.createElement('div');
    col.className = 'col-md-6';
    col.innerHTML =
      '<div class="opcion-edicion h-100' + (clave === edicionActual ? ' seleccionada' : '') + '" data-edicion="' + clave + '" role="button" tabindex="0">' +
        (clave === 'premium' ? '<span class="badge bg-morado etiqueta-premium"><i class="bi bi-star-fill"></i> Más completa</span>' : '') +
        '<div class="d-flex justify-content-between align-items-center mb-2">' +
          '<h6 class="mb-0 fw-bold">' + NOMBRE_EDICION[clave] + '</h6>' +
          '<i class="bi bi-check-circle-fill icono-check"></i>' +
        '</div>' +
        '<p class="precio-edicion mb-2">' + formatoBs(version.precio) + '</p>' +
        '<ul class="list-unstyled small mb-0">' +
          version.incluye.map(function (texto) {
            return '<li><i class="bi bi-check2 text-morado"></i> ' + texto + '</li>';
          }).join('') +
        '</ul>' +
      '</div>';
    contenedor.appendChild(col);
  });

  // Al hacer clic en una opción, se selecciona esa edición
  contenedor.querySelectorAll('.opcion-edicion').forEach(function (opcion) {
    function seleccionar() {
      edicionActual = opcion.dataset.edicion;
      contenedor.querySelectorAll('.opcion-edicion').forEach(function (o) { o.classList.remove('seleccionada'); });
      opcion.classList.add('seleccionada');
      actualizarBotonModal();
    }
    opcion.addEventListener('click', seleccionar);
    opcion.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); seleccionar(); } });
  });
}

// El botón del modal muestra "Agregar" o "Quitar" según el carrito
function actualizarBotonModal() {
  if (!productoActual || mostrandoAgregado) return;
  const precio = productoActual.versiones[edicionActual].precio;
  document.getElementById('modalPrecio').textContent = formatoBs(precio);

  if (buscarEnCarrito(productoActual.id, edicionActual)) {
    btnAgregar.className = 'btn btn-outline-danger';
    btnAgregar.innerHTML = '<i class="bi bi-cart-dash"></i> Quitar del carrito';
  } else {
    btnAgregar.className = 'btn btn-morado';
    btnAgregar.innerHTML = '<i class="bi bi-cart-plus"></i> Agregar al carrito';
  }
}

btnAgregar.addEventListener('click', function () {
  if (mostrandoAgregado) return; // evita doble clic durante "Agregado"
  const id = productoActual.id;

  // Si ya está en el carrito -> se quita (deseleccionar)
  if (buscarEnCarrito(id, edicionActual)) {
    quitarDelCarrito(id, edicionActual);
    return;
  }

  // Si no está -> se agrega
  const precio = productoActual.versiones[edicionActual].precio;
  carrito.push({ id: id, nombre: productoActual.nombre, edicion: edicionActual, precio: precio, cantidad: 1 });
  actualizarCarrito();

  alert(
    'Agregaste al carrito:\n' +
    productoActual.nombre + ' (' + NOMBRE_EDICION[edicionActual] + ') - ' + formatoBs(precio) + '\n\n' +
    'Productos en el carrito: ' + cantidadTotal() + '\n' +
    'Total acumulado: ' + formatoBs(montoTotal())
  );

  // Botón verde "Agregado" por 1.5 segundos
  btnAgregar.className = 'btn btn-success';
  btnAgregar.innerHTML = '<i class="bi bi-check-lg"></i> Agregado';
  mostrandoAgregado = true;
  setTimeout(function () {
    mostrandoAgregado = false;
    actualizarBotonModal();
  }, 1500);
});

// ---------- 3. Carrito ----------
function quitarDelCarrito(id, edicion) {
  carrito = carrito.filter(function (item) { return !(item.id === id && item.edicion === edicion); });
  actualizarCarrito();
}

function cambiarCantidad(id, edicion, cambio) {
  const item = buscarEnCarrito(id, edicion);
  if (!item) return;
  item.cantidad += cambio;
  if (item.cantidad <= 0) {
    quitarDelCarrito(id, edicion);
  } else {
    actualizarCarrito();
  }
}

// Redibuja TODO lo que depende del carrito (se llama después de cada cambio)
function actualizarCarrito() {
  // a) Contador del navbar
  document.getElementById('contadorCarrito').textContent = cantidadTotal();

  // b) Lista del carrito lateral
  const lista = document.getElementById('listaCarrito');
  const vacio = document.getElementById('carritoVacio');
  const pie = document.getElementById('pieCarrito');
  lista.innerHTML = '';

  if (carrito.length === 0) {
    vacio.classList.remove('d-none');
    pie.classList.add('d-none');
  } else {
    vacio.classList.add('d-none');
    pie.classList.remove('d-none');

    carrito.forEach(function (item) {
      const producto = buscarProducto(item.id);
      const li = document.createElement('li');
      li.className = 'item-carrito d-flex gap-3 py-3';
      li.innerHTML =
        '<img src="' + producto.imagen + '" alt="' + item.nombre + '" class="miniatura" style="object-position:' + producto.posicionImagen + '">' +
        '<div class="flex-grow-1">' +
          '<div class="fw-semibold">' + item.nombre + '</div>' +
          '<span class="badge ' + (item.edicion === 'premium' ? 'bg-morado' : 'text-bg-secondary') + '">' + NOMBRE_EDICION[item.edicion] + '</span>' +
          '<div class="d-flex align-items-center justify-content-between mt-2">' +
            '<div class="btn-group btn-group-sm" role="group" aria-label="Cantidad">' +
              '<button class="btn btn-outline-light" data-accion="restar" aria-label="Restar uno">−</button>' +
              '<span class="btn btn-outline-light disabled">' + item.cantidad + '</span>' +
              '<button class="btn btn-outline-light" data-accion="sumar" aria-label="Sumar uno">+</button>' +
            '</div>' +
            '<span class="fw-bold text-morado">' + formatoBs(item.precio * item.cantidad) + '</span>' +
          '</div>' +
        '</div>' +
        '<button class="btn btn-sm btn-link text-danger align-self-start" data-accion="quitar" aria-label="Quitar del carrito"><i class="bi bi-trash3"></i></button>';
      li.dataset.id = item.id;
      li.dataset.edicion = item.edicion;
      lista.appendChild(li);
    });
  }

  // c) Total
  document.getElementById('totalCarrito').textContent = formatoBs(montoTotal());

  // d) Marca "En carrito" en las tarjetas
  document.querySelectorAll('.tarjeta-juego[data-id]').forEach(function (tarjeta) {
    const enCarrito = carrito.some(function (item) { return item.id === tarjeta.dataset.id; });
    tarjeta.classList.toggle('en-carrito', enCarrito);
    tarjeta.querySelector('.badge-en-carrito').classList.toggle('d-none', !enCarrito);
  });

  // e) Si el modal está abierto, actualiza su botón
  actualizarBotonModal();
}

// Botones dentro del carrito (sumar, restar, quitar) con delegación de eventos
document.getElementById('listaCarrito').addEventListener('click', function (e) {
  const boton = e.target.closest('[data-accion]');
  if (!boton) return;
  const li = boton.closest('li');
  const id = li.dataset.id;
  const edicion = li.dataset.edicion;

  if (boton.dataset.accion === 'sumar') cambiarCantidad(id, edicion, 1);
  if (boton.dataset.accion === 'restar') cambiarCantidad(id, edicion, -1);
  if (boton.dataset.accion === 'quitar') quitarDelCarrito(id, edicion);
});

document.getElementById('btnVaciar').addEventListener('click', function () {
  if (confirm('¿Vaciar todo el carrito?')) {
    carrito = [];
    actualizarCarrito();
  }
});

document.getElementById('btnFinalizar').addEventListener('click', function () {
  alert('Compra simulada.\nProductos: ' + cantidadTotal() + '\nTotal a pagar: ' + formatoBs(montoTotal()) + '\n\n¡Gracias por comprar en GameStore!');
  carrito = [];
  actualizarCarrito();
});

// Estado inicial
actualizarCarrito();
