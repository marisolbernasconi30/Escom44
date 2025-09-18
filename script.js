document.addEventListener('DOMContentLoaded', function() {
    // Lógica del modo oscuro
    const themeBtn = document.getElementById('theme-btn');
    const body = document.body;
    themeBtn.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        themeBtn.classList.toggle('active');
    });

    // Lógica del cambio de idioma
    const langBtn = document.getElementById('lang-btn');
    const langSpan = langBtn.querySelector('span');
    langBtn.addEventListener('click', () => {
        langSpan.textContent = (langSpan.textContent === 'ES') ? 'EN' : 'ES';
    });

    // Lógica del menú hamburguesa para móviles
    const hamburger = document.querySelector('.hamburger');
    const navContainer = document.querySelector('.nav-container');
    hamburger.addEventListener('click', () => {
        navContainer.classList.toggle('active');
    });

    // Lógica para la línea activa del menú
    const navLinks = document.querySelectorAll('.nav-links > li > a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.forEach(otherLink => otherLink.classList.remove('active-link'));
            this.classList.add('active-link');
        });
    });

    // --- MODIFICACIÓN: Lógica del carrusel con puntos de navegación ---
    let slideIndex = 1;
    const slides = document.querySelectorAll('.hero-slide');
    const dotsContainer = document.querySelector('.carousel-dots');
    let autoSlideTimeout;

    if (slides.length > 0) {
        slides.forEach((_, i) => {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            dot.addEventListener('click', () => currentSlide(i + 1));
            dotsContainer.appendChild(dot);
        });
        const dots = document.querySelectorAll('.dot');

        const showSlide = (n) => {
            if (n > slides.length) { slideIndex = 1; }
            if (n < 1) { slideIndex = slides.length; }

            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));

            slides[slideIndex - 1].classList.add('active');
            dots[slideIndex - 1].classList.add('active');
        };

        const startAutoSlide = () => {
            autoSlideTimeout = setTimeout(() => {
                slideIndex++;
                showSlide(slideIndex);
                startAutoSlide();
            }, 5000);
        };
        
        window.plusSlides = (n) => {
            clearTimeout(autoSlideTimeout);
            showSlide(slideIndex += n);
            startAutoSlide();
        };

        window.currentSlide = (n) => {
            clearTimeout(autoSlideTimeout);
            showSlide(slideIndex = n);
            startAutoSlide();
        };

        showSlide(slideIndex);
        startAutoSlide();
    }

    // --- MODIFICACIÓN: Lógica del buscador para resaltar texto ---
    const searchInput = document.getElementById('search-input');
    const content = document.getElementById('main-content');
    let originalHTML = content.innerHTML;

    function unhighlight() {
        // Elimina solo los <mark>, es más eficiente que reemplazar todo el HTML
        const marks = content.querySelectorAll('mark');
        marks.forEach(mark => {
            const parent = mark.parentNode;
            parent.replaceChild(document.createTextNode(mark.textContent), mark);
            parent.normalize(); // Une nodos de texto adyacentes
        });
    }

    function highlightText(term) {
        unhighlight(); // Quita resaltados anteriores
        if (!term.trim()) return;

        const regex = new RegExp(`(${term})`, 'gi');
        const treeWalker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT, (node) => {
            // No buscar en scripts o estilos
            const parentTag = node.parentElement.tagName.toLowerCase();
            if (parentTag === 'script' || parentTag === 'style' || parentTag === 'mark') {
                return NodeFilter.FILTER_REJECT;
            }
            return regex.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
        });
        
        const nodes = [];
        while (treeWalker.nextNode()) nodes.push(treeWalker.currentNode);

        nodes.forEach(node => {
            const fragment = document.createDocumentFragment();
            const parts = node.nodeValue.split(regex);
            
            parts.forEach(part => {
                if (part.match(regex)) {
                    const mark = document.createElement('mark');
                    mark.textContent = part;
                    fragment.appendChild(mark);
                } else {
                    fragment.appendChild(document.createTextNode(part));
                }
            });
            node.parentNode.replaceChild(fragment, node);
        });
    }

    searchInput.addEventListener('input', (e) => {
        highlightText(e.target.value);
    });
});