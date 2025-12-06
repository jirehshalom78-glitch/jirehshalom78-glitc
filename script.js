document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       1. AÑO AUTOMÁTICO (FOOTER)
       ========================================= */
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    /* =========================================
       2. MENÚ RESPONSIVO (HAMBURGUESA)
       ========================================= */
    const toggleMenu = document.getElementById("menuToggle");
    const mainMenu = document.getElementById("main-menu");

    if (toggleMenu && mainMenu) {
        toggleMenu.addEventListener("click", () => {
            // Alternamos la clase 'show' que definimos en el CSS
            mainMenu.classList.toggle("show");
            
            // Cambiamos el icono de hamburguesa a equis (opcional visual)
            const icon = toggleMenu.querySelector('i');
            if (mainMenu.classList.contains('show')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Cierra el menú automáticamente al hacer clic en un enlace
        mainMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mainMenu.classList.remove("show");
                toggleMenu.querySelector('i').classList.remove('fa-times');
                toggleMenu.querySelector('i').classList.add('fa-bars');
            });
        });
    }

    /* =========================================
       3. SLIDER (Lógica de Desvanecimiento)
       ========================================= */
    const slides = document.querySelectorAll(".slide");
    const btnNext = document.getElementById("next");
    const btnPrev = document.getElementById("prev");
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        // Quitamos la clase active de todas las slides
        slides.forEach(slide => slide.classList.remove("active"));

        // Calculamos el índice correcto (cíclico)
        if (index >= slides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = index;
        }

        // Añadimos la clase active a la slide actual
        slides[currentSlide].classList.add("active");
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    // Event Listeners para los botones
    if (btnNext && btnPrev) {
        btnNext.addEventListener("click", () => {
            nextSlide();
            resetTimer(); // Reinicia el contador si el usuario toca un botón
        });
        btnPrev.addEventListener("click", () => {
            prevSlide();
            resetTimer();
        });
    }

    // Auto Slider
    function startTimer() {
        slideInterval = setInterval(nextSlide, 5000); // Cambia cada 5 segundos
    }

    function resetTimer() {
        clearInterval(slideInterval);
        startTimer();
    }

    // Iniciar el timer
    if (slides.length > 0) {
        startTimer();
    }

    /* =========================================
       4. TABS (PESTAÑAS)
       ========================================= */
    const tabs = document.querySelectorAll(".tab");
    const contents = document.querySelectorAll(".tab-content");

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            // Remover active de todos
            tabs.forEach(t => t.classList.remove("active"));
            contents.forEach(c => c.classList.remove("active"));

            // Activar el seleccionado
            tab.classList.add("active");
            const targetId = tab.getAttribute("data-tab");
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.classList.add("active");
            }
        });
    });

    /* =========================================
       5. FORMULARIO DE CONTACTO
       ========================================= */
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            // Simulación de envío
            const btn = contactForm.querySelector('button');
            const originalText = btn.textContent;
            
            btn.textContent = 'Enviando...';
            btn.disabled = true;

            setTimeout(() => {
                alert("¡Gracias! Hemos recibido tu mensaje correctamente.");
                contactForm.reset();
                btn.textContent = originalText;
                btn.disabled = false;
            }, 1500);
        });
    }
});