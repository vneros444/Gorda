document.addEventListener("DOMContentLoaded", function() {

    const musica = document.getElementById("musica");
    musica.volume = 0.5;

    // Intentar autoplay
    musica.play().catch(() => {
        console.log("Autoplay bloqueado, esperando interacción...");
    });

    // Si el navegador bloquea, reproducir al primer toque
    document.body.addEventListener("click", function() {
        if (musica.paused) {
            musica.play();
        }
    }, { once: true });

});

function mostrarSeccion(id){
    const secciones = document.querySelectorAll(".seccion");
    secciones.forEach(sec => sec.style.display="none");
    document.getElementById(id).style.display="block";

    window.scrollTo({
        top: document.getElementById(id).offsetTop - 50,
        behavior: "smooth"
    });
}

function abrirModal(imagen){
    const modal = document.getElementById("modal");
    const imagenModal = document.getElementById("imagenModal");

    modal.style.display = "flex";
    imagenModal.src = imagen.src;
}

function cerrarModal(){
    document.getElementById("modal").style.display = "none";
}