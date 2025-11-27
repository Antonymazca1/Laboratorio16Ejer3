const btnMenu = document.getElementById("btnMenu");
const menu = document.getElementById("menuOpciones");

// Abrir/cerrar men
btnMenu.addEventListener("click", function(event) {
    event.stopPropagation(); // Evita que el clic llegue al body
    menu.classList.toggle("show");
});

// Cerrar el menú al hacer clic fuera
document.addEventListener("click", function() {
    menu.classList.remove("show");
});
