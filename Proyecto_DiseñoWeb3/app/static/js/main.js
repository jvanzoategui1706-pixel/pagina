// =====================================================================
// NEXORA - Modo claro / oscuro
// Bootstrap 5.3 cambia todos sus colores con el atributo data-bs-theme
// en la etiqueta <html>. Aquí solo lo alternamos y lo guardamos.
// =====================================================================

const html = document.documentElement;
const botonTema = document.getElementById('boton-tema');
const iconoTema = document.getElementById('icono-tema');

function aplicarTema(tema) {
    html.setAttribute('data-bs-theme', tema);
    // Luna en modo claro, sol en modo oscuro
    iconoTema.className = tema === 'dark' ? 'bi bi-sun' : 'bi bi-moon';
}

// Al cargar: usar el tema guardado (o claro por defecto)
aplicarTema(localStorage.getItem('tema') || 'light');

// Al hacer clic: cambiar y guardar
botonTema.addEventListener('click', function () {
    const nuevoTema = html.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
    aplicarTema(nuevoTema);
    localStorage.setItem('tema', nuevoTema);
});


// =====================================================================
// Aviso si la foto pesa más de lo permitido (antes de enviar el formulario)
// Se usa en los <input type="file" data-max-mb="2">
// =====================================================================
document.querySelectorAll('input[type="file"][data-max-mb]').forEach(function (campo) {
    campo.addEventListener('change', function () {
        const maximo = Number(campo.dataset.maxMb) * 1024 * 1024;
        const archivo = campo.files[0];
        if (archivo && archivo.size > maximo) {
            alert('La foto pesa más de ' + campo.dataset.maxMb + ' MB. Elige una imagen más liviana.');
            campo.value = '';  // se quita para que no se envíe
        }
    });
});
