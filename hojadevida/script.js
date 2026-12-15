// ===== Práctica 1: modo oscuro y claro =====
const botonTema = document.getElementById("btn-tema");

botonTema.addEventListener("click", () => {
    document.body.classList.toggle("modo-oscuro");
});

// ===== Práctica 2: calculadora de promedio =====
const btnCalcular = document.getElementById("btn-calcular");

btnCalcular.addEventListener("click", () => {
    const nota1 = parseFloat(document.getElementById("nota1").value) || 0;
    const nota2 = parseFloat(document.getElementById("nota2").value) || 0;
    const nota3 = parseFloat(document.getElementById("nota3").value) || 0;

    const promedio = (nota1 + nota2 + nota3) / 3;

    let estado;
    if (promedio >= 51) {
        estado = "Aprobado ✅";
    } else {
        estado = "Reprobado ❌";
    }

    document.getElementById("resultado-promedio").textContent =
        "Tu promedio es: " + promedio.toFixed(2) + " – " + estado;
});

// ===== Práctica 3: validación de formulario =====
const form = document.getElementById("form-contacto");
const error = document.getElementById("mensaje-error");
const exito = document.getElementById("mensaje-exito");

form.addEventListener("submit", (e) => {
    e.preventDefault(); // no enviar

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    error.textContent = "";
    exito.textContent = "";

    if (nombre === "") {
        error.textContent = "Nombre obligatorio.";
        return;
    }

    if (!email.includes("@")) {
        error.textContent = "Correo no válido.";
        return;
    }

    if (mensaje.length < 10) {
        error.textContent = "El mensaje debe tener al menos 10 caracteres.";
        return;
    }

    exito.textContent = "¡Mensaje enviado!";
    form.reset();
});
