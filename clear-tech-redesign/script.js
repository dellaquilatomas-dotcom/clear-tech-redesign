// ===== CLEAR-TECH WEBSITE JAVASCRIPT =====

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== CONTROL DE VIDEO DE FONDO =====
    const backgroundVideo = document.getElementById('background-video');
    
    if (backgroundVideo) {
        // Asegurar que el video se reproduzca automáticamente
        backgroundVideo.play().catch(function(error) {
            console.log('Error al reproducir el video automáticamente:', error);
            // Si falla la reproducción automática, intentar reproducir cuando el usuario interactúe
            document.addEventListener('click', function() {
                backgroundVideo.play().catch(function(err) {
                    console.log('Error al reproducir el video:', err);
                });
            }, { once: true });
        });
        
        // Reiniciar el video si se pausa
        backgroundVideo.addEventListener('pause', function() {
            this.play().catch(function(error) {
                console.log('Error al reanudar el video:', error);
            });
        });
        
        // Asegurar que el video esté en bucle
        backgroundVideo.addEventListener('ended', function() {
            this.currentTime = 0;
            this.play().catch(function(error) {
                console.log('Error al reiniciar el video:', error);
            });
        });
        
        // Optimizar para dispositivos móviles
        if (window.innerWidth <= 768) {
            backgroundVideo.muted = true;
            backgroundVideo.playsInline = true;
        }
    }
    
    // ===== NAVEGACIÓN MÓVIL =====
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Cambiar ícono del botón
            const icon = navToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Cerrar menú al hacer click en un enlace
        const navLinks = document.querySelectorAll('.nav__link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                const icon = navToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }
    
    // ===== SCROLL SUAVE PARA ENLACES INTERNOS =====
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== CTA STICKY =====
    const ctaSticky = document.getElementById('cta-sticky');
    const ctaClose = document.getElementById('cta-close');
    
    if (ctaSticky && ctaClose) {
        // Mostrar CTA sticky después de scroll
        window.addEventListener('scroll', function() {
            const scrollY = window.scrollY;
            if (scrollY > 500) {
                ctaSticky.classList.add('visible');
            } else {
                ctaSticky.classList.remove('visible');
            }
        });
        
        // Cerrar CTA sticky
        ctaClose.addEventListener('click', function() {
            ctaSticky.style.display = 'none';
        });
    }
    
    // ===== ANIMACIÓN DE CONTADOR PARA MÉTRICAS =====
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        }
        
        updateCounter();
    }
    
    // ===== INTERSECCIÓN OBSERVER MEJORADO PARA ANIMACIONES =====
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Animar contadores cuando las métricas sean visibles
                if (entry.target.classList.contains('metrics')) {
                    const counters = document.querySelectorAll('.metric__number');
                    counters.forEach((counter, index) => {
                        setTimeout(() => {
                            const target = parseInt(counter.getAttribute('data-target'));
                            animateCounter(counter, target);
                        }, index * 200);
                    });
                }
                
                // Animar cards de servicios de forma escalonada
                if (entry.target.classList.contains('services')) {
                    const cards = entry.target.querySelectorAll('.service__card');
                    cards.forEach((card, index) => {
                        setTimeout(() => {
                            card.style.animation = `cardSlideUp 0.6s var(--ease-out-expo) both`;
                        }, index * 150);
                    });
                }
                
                // Animar testimonios de forma escalonada
                if (entry.target.classList.contains('testimonials')) {
                    const testimonialCards = entry.target.querySelectorAll('.testimonial__card');
                    testimonialCards.forEach((card, index) => {
                        setTimeout(() => {
                            card.style.animation = `testimonialSlideUp 0.6s var(--ease-out-expo) both`;
                        }, index * 200);
                    });
                }
            }
        });
    }, observerOptions);
    
    // Observar elementos para animaciones
    const animatedElements = document.querySelectorAll('.services, .metrics, .testimonials, .contact, .calendar');
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
    
    // Añadir animaciones CSS para las nuevas transiciones
    const style = document.createElement('style');
    style.textContent = `
        @keyframes cardSlideUp {
            from {
                opacity: 0;
                transform: translateY(60px) scale(0.95);
            }
            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }
        
        @keyframes testimonialSlideUp {
            from {
                opacity: 0;
                transform: translateY(40px) rotateX(10deg);
            }
            to {
                opacity: 1;
                transform: translateY(0) rotateX(0deg);
            }
        }
        
        .service__card {
            opacity: 0;
            transform: translateY(60px) scale(0.95);
        }
        
        .testimonial__card {
            opacity: 0;
            transform: translateY(40px) rotateX(10deg);
        }
    `;
    document.head.appendChild(style);
    
    // ===== FORMULARIO DE CONTACTO =====
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener datos del formulario
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Validar campos requeridos
            const requiredFields = ['name', 'email', 'company', 'phone', 'service'];
            let isValid = true;
            
            requiredFields.forEach(field => {
                const input = this.querySelector(`[name="${field}"]`);
                if (!data[field] || data[field].trim() === '') {
                    input.style.borderColor = '#ef4444';
                    isValid = false;
                } else {
                    input.style.borderColor = '#e5e7eb';
                }
            });
            
            // Validar email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const emailInput = this.querySelector('[name="email"]');
            if (data.email && !emailRegex.test(data.email)) {
                emailInput.style.borderColor = '#ef4444';
                isValid = false;
            }
            
            if (isValid) {
                // Simular envío del formulario
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                
                submitBtn.textContent = 'Enviando...';
                submitBtn.disabled = true;
                
                // Simular delay de envío
                setTimeout(() => {
                    // Mostrar mensaje de éxito
                    showNotification('¡Consulta enviada exitosamente! Te contactaremos en menos de 2 horas.', 'success');
                    
                    // Resetear formulario
                    this.reset();
                    
                    // Restaurar botón
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 2000);
            } else {
                showNotification('Por favor, completa todos los campos requeridos correctamente.', 'error');
            }
        });
    }
    
    // ===== SISTEMA DE NOTIFICACIONES =====
    function showNotification(message, type = 'info') {
        // Crear elemento de notificación
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.innerHTML = `
            <div class="notification__content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
            <button class="notification__close" onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        // Añadir estilos si no existen
        if (!document.querySelector('#notification-styles')) {
            const styles = document.createElement('style');
            styles.id = 'notification-styles';
            styles.textContent = `
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: white;
                    border-radius: 8px;
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
                    padding: 16px 20px;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    z-index: 10000;
                    max-width: 400px;
                    animation: slideInRight 0.3s ease;
                }
                
                .notification--success {
                    border-left: 4px solid #10b981;
                }
                
                .notification--error {
                    border-left: 4px solid #ef4444;
                }
                
                .notification--info {
                    border-left: 4px solid #3b82f6;
                }
                
                .notification__content {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    flex: 1;
                }
                
                .notification__content i {
                    font-size: 18px;
                }
                
                .notification--success .notification__content i {
                    color: #10b981;
                }
                
                .notification--error .notification__content i {
                    color: #ef4444;
                }
                
                .notification--info .notification__content i {
                    color: #3b82f6;
                }
                
                .notification__close {
                    background: none;
                    border: none;
                    cursor: pointer;
                    color: #6b7280;
                    font-size: 14px;
                    padding: 4px;
                }
                
                .notification__close:hover {
                    color: #374151;
                }
                
                @keyframes slideInRight {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
            `;
            document.head.appendChild(styles);
        }
        
        // Añadir al DOM
        document.body.appendChild(notification);
        
        // Auto-remover después de 5 segundos
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }
    
    // ===== EFECTOS DE HOVER PARA CARDS =====
    const cards = document.querySelectorAll('.service__card, .testimonial__card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // ===== SCROLL TO TOP BUTTON =====
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.setAttribute('aria-label', 'Volver arriba');
    document.body.appendChild(scrollToTopBtn);
    
    // Añadir estilos para el botón
    const scrollToTopStyles = document.createElement('style');
    scrollToTopStyles.textContent = `
        .scroll-to-top {
            position: fixed;
            bottom: 20px;
            right: 20px;
            width: 50px;
            height: 50px;
            background: var(--clear-tech-blue);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            display: none;
            align-items: center;
            justify-content: center;
            font-size: 18px;
            box-shadow: 0 4px 12px rgba(30, 64, 175, 0.3);
            transition: all 0.3s ease;
            z-index: 1000;
        }
        
        .scroll-to-top:hover {
            background: var(--clear-tech-dark);
            transform: translateY(-2px);
            box-shadow: 0 6px 16px rgba(30, 64, 175, 0.4);
        }
        
        .scroll-to-top.visible {
            display: flex;
        }
    `;
    document.head.appendChild(scrollToTopStyles);
    
    // Mostrar/ocultar botón según scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });
    
    // Funcionalidad del botón
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ===== LAZY LOADING PARA IMÁGENES =====
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
    
    // ===== VALIDACIÓN EN TIEMPO REAL PARA FORMULARIO =====
    const formInputs = document.querySelectorAll('.form__input');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.style.borderColor === 'rgb(239, 68, 68)') {
                validateField(this);
            }
        });
    });
    
    function validateField(field) {
        const value = field.value.trim();
        const fieldName = field.getAttribute('name');
        
        // Resetear estilo
        field.style.borderColor = '#e5e7eb';
        
        if (field.hasAttribute('required') && !value) {
            field.style.borderColor = '#ef4444';
            return false;
        }
        
        if (fieldName === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                field.style.borderColor = '#ef4444';
                return false;
            }
        }
        
        if (fieldName === 'phone' && value) {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(value.replace(/\s/g, ''))) {
                field.style.borderColor = '#ef4444';
                return false;
            }
        }
        
        return true;
    }
    
    // ===== CARRUSEL DE TESTIMONIOS (OPCIONAL) =====
    const testimonialCards = document.querySelectorAll('.testimonial__card');
    if (testimonialCards.length > 3) {
        // Implementar carrusel si hay más de 3 testimonios
        let currentIndex = 0;
        const cardsPerView = window.innerWidth > 1023 ? 3 : window.innerWidth > 767 ? 2 : 1;
        
        function showTestimonials() {
            testimonialCards.forEach((card, index) => {
                if (index >= currentIndex && index < currentIndex + cardsPerView) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        }
        
        // Inicializar
        showTestimonials();
        
        // Auto-rotar cada 5 segundos
        setInterval(() => {
            currentIndex = (currentIndex + 1) % (testimonialCards.length - cardsPerView + 1);
            showTestimonials();
        }, 5000);
    }
    
    // ===== PERFORMANCE: DEBOUNCE PARA SCROLL =====
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // Aplicar debounce a eventos de scroll
    const debouncedScrollHandler = debounce(function() {
        // Lógica de scroll optimizada
    }, 16);
    
    window.addEventListener('scroll', debouncedScrollHandler);
    
    // ===== INICIALIZACIÓN COMPLETA =====
    console.log('Clear-Tech website initialized successfully!');
    
    // Mostrar mensaje de bienvenida
    setTimeout(() => {
        showNotification('¡Bienvenido a Clear-Tech! ¿En qué podemos ayudarte?', 'info');
    }, 1000);
    
});

// ===== FUNCIONES GLOBALES =====

// Función para abrir calendario en nueva ventana
function openCalendar() {
    window.open('https://calendar.google.com/calendar/embed?src=tu-email%40gmail.com&ctz=America%2FMexico_City', '_blank');
}

// Función para copiar información de contacto
function copyContactInfo(type) {
    const contactInfo = {
        phone: '+1 (555) 123-4567',
        email: 'hola@clear-tech.com',
        address: '123 Tech Street, Silicon Valley, CA'
    };
    
    navigator.clipboard.writeText(contactInfo[type]).then(() => {
        showNotification(`${type} copiado al portapapeles`, 'success');
    });
}

// Función para compartir en redes sociales
function shareOnSocial(platform) {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent('Clear-Tech - Soluciones IT que Transforman tu Negocio');
    
    const shareUrls = {
        twitter: `https://twitter.com/intent/tweet?url=${url}&text=${title}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`
    };
    
    if (shareUrls[platform]) {
        window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    }
}
