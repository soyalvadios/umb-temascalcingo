/* =================================================================
   UMB TEMASCALCINGO — JavaScript
   Solo lo necesario: navbar, menú, slider, scroll-reveal, galería y form.
   ================================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------------------------------------------------------------
     1. NAVBAR: sombra al hacer scroll + menú hamburguesa
     --------------------------------------------------------------- */
  const navbar   = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu  = document.getElementById('navMenu');

  window.addEventListener('scroll', function () {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });

  navToggle.addEventListener('click', function () {
    navMenu.classList.toggle('open');
    navToggle.classList.toggle('active');
  });

  // Cerrar el menú al tocar un enlace (en celular)
  navMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navMenu.classList.remove('open');
      navToggle.classList.remove('active');
    });
  });

  /* ---------------------------------------------------------------
     2. SLIDER de fotos (automático + botones + puntos)
     --------------------------------------------------------------- */
  const track = document.getElementById('sliderTrack');
  const slides = track ? track.children : [];
  const dotsBox = document.getElementById('sliderDots');
  let index = 0;
  let timer = null;
  const INTERVALO = 4500; // tiempo entre fotos (ms)

  if (track && slides.length) {
    // Crear los puntos
    for (let i = 0; i < slides.length; i++) {
      const dot = document.createElement('button');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', function () { goTo(i); reiniciar(); });
      dotsBox.appendChild(dot);
    }
    const dots = dotsBox.children;

    function goTo(i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = 'translateX(' + (-index * 100) + '%)';
      for (let d = 0; d < dots.length; d++) dots[d].classList.toggle('active', d === index);
    }
    function siguiente() { goTo(index + 1); }
    function anterior() { goTo(index - 1); }
    function iniciar() { timer = setInterval(siguiente, INTERVALO); }
    function reiniciar() { clearInterval(timer); iniciar(); }

    document.getElementById('nextBtn').addEventListener('click', function () { siguiente(); reiniciar(); });
    document.getElementById('prevBtn').addEventListener('click', function () { anterior(); reiniciar(); });

    iniciar();
  }

  /* ---------------------------------------------------------------
     3. ANIMACIÓN FADE-UP al hacer scroll (IntersectionObserver)
     --------------------------------------------------------------- */
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // solo una vez
      }
    });
  }, { threshold: 0.15 });
  reveals.forEach(function (el) { observer.observe(el); });

  /* ---------------------------------------------------------------
     4. GALERÍA: lightbox (clic para ver la imagen grande)
     --------------------------------------------------------------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.gallery-item img').forEach(function (img) {
    img.addEventListener('click', function () {
      lightboxImg.src = img.src;
      lightbox.classList.add('open');
    });
  });
  function cerrarLightbox() { lightbox.classList.remove('open'); }
  if (lightbox) {
    lightboxClose.addEventListener('click', cerrarLightbox);
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) cerrarLightbox(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrarLightbox(); });
  }

  /* ---------------------------------------------------------------
     5. FORMULARIO de contacto (sin backend: solo muestra alerta)
     --------------------------------------------------------------- */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Gracias por tu mensaje. Pronto nos pondremos en contacto.');
      form.reset();
    });
  }

});
