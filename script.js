document.addEventListener('DOMContentLoaded', () => {
  const formulario = document.getElementById('formulario-contacto');

  formulario.addEventListener('submit', function(e) {
    e.preventDefault(); // evita recargar la página
    alert('¡Gracias! Tu mensaje ha sido enviado.');
    formulario.reset();
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('modal-img');
  const modalImg = modal.querySelector('img');

  const imgs = document.querySelectorAll('.carousel img');

  imgs.forEach(img => {
    img.addEventListener('click', () => {
      modalImg.src = img.src;
      modalImg.alt = img.alt;
      modal.classList.add('show'); // mostrar modal
    });
  });

  modal.addEventListener('click', () => {
    modal.classList.remove('show'); // ocultar modal
  });
});
// Obtener elementos
const fanModal = document.getElementById("fanModal");
const openBtn = document.getElementById("openReviewsBtn");
const closeBtn = document.getElementsByClassName("close")[0];

// Abrir modal al hacer clic
openBtn.onclick = function(e) {
    e.preventDefault(); // evita que el enlace haga scroll
    fanModal.style.display = "block";
}

// Cerrar modal con X
closeBtn.onclick = function() {
    fanModal.style.display = "none";
}

// Cerrar modal al hacer clic fuera del contenido
window.onclick = function(event) {
    if (event.target == fanModal) {
        fanModal.style.display = "none";
    }
}

    // Selecciona todas las imágenes dentro de Peluches Destacados
    const boxes = document.querySelectorAll('#sau .box img');
    const imgModal = document.getElementById('img-modal');
    const modalImg = document.querySelector('.modal-img');
    const closeImg = document.querySelector('.close-img');

    boxes.forEach(img => {
        img.addEventListener('click', () => {
            modalImg.src = img.src;  // Muestra la misma imagen
            imgModal.style.display = 'flex'; // Mostrar modal
        });
    });

    // Cerrar modal con X
    closeImg.addEventListener('click', () => {
        imgModal.style.display = 'none';
    });

    // Cerrar modal haciendo click fuera de la imagen
    imgModal.addEventListener('click', (e) => {
        if (e.target === imgModal) {
            imgModal.style.display = 'none';
        }
    });

const toggle = document.getElementById('mobile-menu');
const navbar = document.querySelector('.navbar');

toggle.addEventListener('click', () => {
    toggle.classList.toggle('active'); // anima las barras
    navbar.classList.toggle('active'); // abre/cierra el menú
});
