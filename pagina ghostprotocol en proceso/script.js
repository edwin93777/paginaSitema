// Animaciones de scroll
document.addEventListener('DOMContentLoaded', function() {
    // Configurar elementos para animación
    const elementosParaAnimar = document.querySelectorAll('section, .card');
    
    elementosParaAnimar.forEach(elemento => {
        elemento.classList.add('fade-in');
    });
    
    // Observador de intersección para animaciones
    const observador = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });
    
    elementosParaAnimar.forEach(elemento => {
        observador.observe(elemento);
    });
    
    // Navegación suave
    document.querySelectorAll('nav a').forEach(enlace => {
        enlace.addEventListener('click', function(e) {
            e.preventDefault();
            
            const objetivo = document.querySelector(this.getAttribute('href'));
            if (objetivo) {
                window.scrollTo({
                    top: objetivo.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Efecto para botones de compra
    document.querySelectorAll('.comprar-btn').forEach(boton => {
        boton.addEventListener('click', function() {
            // Animación de pulsación
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            // Aquí puedes agregar la lógica para procesar la compra
            alert('Funcionalidad de compra en desarrollo. Próximamente disponible.');
        });A
    });
    
    // Efecto de cambio de color en el header al hacer scroll
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(17, 17, 17, 0.95)';
            header.style.backdropFilter = 'blur(5px)';
        } else {
            header.style.background = '#111';
            header.style.backdropFilter = 'none';
        }
    });
});