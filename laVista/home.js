// Modo oscuro
function darkMode() {
  document.body.classList.toggle('darkMode');
}

// Buscador de recetas
const buscador = document.getElementById("buscador");

// Espera a que el DOM esté cargado
document.addEventListener("DOMContentLoaded", () => {
  const recetas = document.querySelectorAll(".grid > div");
  const botones = document.querySelectorAll("#filtros .btn");

  // --- FILTRO POR TEXTO ---
  buscador.addEventListener("input", (e) => {

    const texto = e.target.value.toLowerCase();

    recetas.forEach((receta) => {
      const titulo = receta.querySelector("h2").textContent.toLowerCase();
      receta.style.display = titulo.includes(texto) ? "block" : "none";
    });
  });

  // --- FILTRO POR CATEGORÍA ---
  botones.forEach((boton) => {
    boton.addEventListener("click", () => {
      // Quitar clase activa de todos
      botones.forEach((btn) => btn.classList.remove("active"));
      boton.classList.add("active");

      const categoria = boton.getAttribute("data-categoria");

      recetas.forEach((receta) => {
        if (categoria === "todo" || receta.classList.contains(categoria)) {
          receta.style.display = "block";
          receta.classList.add("mostrar");
          receta.classList.remove("ocultar");
        } else {
          receta.classList.add("ocultar");
          setTimeout(() => {
            receta.style.display = "none";
            receta.classList.remove("mostrar");
          }, 300);
        }
      });
    });
  });
});



const token = localStorage.getItem("token");

    if (token) {
        alert("Usuario logueado. Token detectado: " + token);
    } else {
        alert("Usuario NO logueado. No hay token.");
    }



   