




const form = document.getElementById("registroForm");

form.addEventListener("submit", function(e) {
e.preventDefault();

// limpiar mensajes previos
document.querySelectorAll(".error").forEach(e => e.textContent = "");
document.getElementById("mensaje").textContent = "";

// capturar valores
const usuario = document.getElementById("usuario").value.trim();
const email = document.getElementById("email").value.trim();
const receta = document.getElementById("receta").value.trim();
const password = document.getElementById("password").value.trim();

let valido = true;

// validaciones
if (usuario === "") {
document.getElementById("usuarioError").textContent = "El nombre de usuario es obligatorio.";
valido = false;
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailRegex.test(email)) {
document.getElementById("emailError").textContent = "Ingresa un correo válido.";
valido = false;
}

if (receta === "") {
document.getElementById("recetaError").textContent = "Por favor escribe tu receta favorita.";
valido = false;
}

if (password.length < 6) {
document.getElementById("passwordError").textContent = "La contraseña debe tener al menos 6 caracteres.";
valido = false;
}

// si todo está bien
if (valido) {
document.getElementById("mensaje").textContent = "✅ Registro exitoso. ¡Gracias por compartir tu receta!";
form.reset();
}
});
