
document.getElementById("menu-container").innerHTML = `
    <div data-bs-theme="light">
<!-- BARRA SUPERIOR -->
<!-- BARRA SUPERIOR -->
<div class="small py-1">
  <div class="container-fluid d-flex justify-content-between align-items-center flex-wrap">
    
    <!-- Iconos -->
    <div class="d-flex align-items-center">
    <i class="bi bi-telephone p-1"></i></i>+54(03404)481266/481096
    <a class="nav-link px-2" href="https://maps.app.goo.gl/DQ8vJ4FrvbSDC5Cu6" target="_blank"><i class="bi bi-geo-alt-fill p-1"></i>Sarmiento 755- Gálvez, Santa Fe</a>
    </div>
    
    <div class="d-flex">
    <!-- Accesos -->
    <a class="nav-link px-1 border-end" href="#">Contacto</a>
    <a class="nav-link px-1 border-end" href="biblioteca8.html">Ingresantes</a>
    <a class="nav-link px-1 border-end" href="preguntas_frecuentes9.html">Preguntas Frecuentes</a>
    </div>

    <div class="d-flex align-items-center">
    <a class="nav-link px-2" href="https://www.facebook.com/escom.galvez" target="_blank"><i class="bi bi-facebook" style="font-size:1rem; color:#1877F2;"></i></a>
    <a class="nav-link px-2" href="https://www.instagram.com/escom44/" target="_blank"><i class="bi bi-instagram" style="font-size:1rem; color:#E4405F;"></i></a>
    <a class="nav-link px-2" href="#"><i class="bi bi-globe"></i> ES</a>
    <a class="nav-link px-2" href="#"><i id="themeToggle" class="bi bi-moon-fill" role="button" style="font-size: 1rem; cursor: pointer;"></i></a>
    </div>

  </div>
</div>

<!-- BARRA PRINCIPAL -->
<nav class="navbar navbar-expand-md py-1 border-top">
  <div class="container-fluid">

    <!-- LOGO -->
    <a class="navbar-brand d-flex align-items-center" href="pagina_principal1.html">
      <img src="Imagenes/Imagenes Webp/Logo Escom44/Logo-Azul.webp" alt="Logo Institución" width="70" class="me-2">
      <span class="d-none d-md-inline"><strong>Escuela Superior de Comercio Nº44</strong></span>
      <img src="Imagenes/Imagenes Webp/Imagenes Tarjetas Inicio/Logo-Analisis de sistemas.webp" alt="Logo Institución" width="50" class="me-0">
      <img src="Imagenes/Imagenes Webp/Imagenes Tarjetas Inicio/Logo-Gestion Industrial.webp" alt="Logo Institución" width="50" class="me-2">
    </a>

    <!-- Botón hamburguesa -->
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarMain"
      aria-controls="navbarMain" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>

    <!-- Menú -->
    <div class="collapse navbar-collapse" id="navbarMain">
      <ul class="navbar-nav ms-md-auto text-start text-md-end">
        <li class="nav-item"><a class="nav-link" href="pagina_principal1.html"><i class="bi bi-house p-1"></i>Inicio</a></li>

        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" id="institucionDropdown" role="button" data-bs-toggle="dropdown">Institución</a>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="historia2.html">Historia</a></li>
            <li><a class="dropdown-item" href="#">Secretaría</a></li>
            <li><a class="dropdown-item" href="#">Recorrer Institución</a></li>
          </ul>
        </li>

        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" id="ofertaDropdown" role="button" data-bs-toggle="dropdown">Oferta académica</a>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="nivel_medio7.html">Nivel medio</a></li>
            <li><a class="dropdown-item" href="oferta_academica3.html">Nivel superior</a></li>
          </ul>
        </li>

        <li class="nav-item"><a class="nav-link" href="docentes4.html">Docentes</a></li>
        <li class="nav-item"><a class="nav-link" href="noticias">Eventos</a></li>
        <li class="nav-item"><a class="nav-link" href="#">Galeria</a></li>
      </ul>
    </div>

  </div>
</nav>

<!-- Bootstrap JS -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>

<script>
      const body = document.body;
      const themeToggle = document.getElementById('themeToggle');

      themeToggle.addEventListener('click', () => {
        if (body.getAttribute('data-bs-theme') === 'light') {
          alert("prueba modo claro")
          body.setAttribute('data-bs-theme', 'dark');
          themeToggle.classList.remove('bi-moon-fill');
          themeToggle.classList.add('bi-sun-fill');
        } else {
          body.setAttribute('data-bs-theme', 'light');
          themeToggle.classList.remove('bi-sun-fill');
          themeToggle.classList.add('bi-moon-fill');
        }
      });
</script>

</div>
  `;

document.getElementById("footer-container").innerHTML = 
`<div>
<!-- Footer -->
<footer class="d-md-flex py-1 mt-1 align-items-center border-top">
       <!-- Logo --> 
      <div class="col-md-4 text-center mb-3 mb-md-0">
        <a href="pagina_principal1.html"><img src="Imagenes/Imagenes Webp/Logo Escom44/Logo-Azul.webp" alt="Logo" width="70" class="me-2"></a>
      </div>
      <!-- Texto institucional -->
      <div class="col-md-4 text-center mb-3 mb-md-0">
        <p class="mb-1">&copy; 2024 Escuela Superior de Comercio Nº44</p>
        <p class="mb-0">
          Sarmiento 755 (2252) Gálvez - Santa Fe <br>
          Tel: +54 (03404) 481266 | 481096
        </p>
      </div>
      <!-- Google Maps miniatura -->
      <div class="col-md-4 text-center">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3382.5281387684063!2d-61.224430024918526!3d-32.027893173985674!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95b58c7b4aecb8a5%3A0xe613ed4ecca003b0!2sEscuela%20Superior%20de%20Comercio%20N%C2%BA%2044!5e0!3m2!1ses-419!2sar!4v1758392708313!5m2!1ses-419!2sar" width="150" height="150" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
    
  
</footer>

<!-- Bootstrap JS -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
</div>`;
