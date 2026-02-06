
// CARRUSEL AUTOMÁTICO CON CONTROLES

class Carrusel {
  constructor() {
    this.wrapper = document.querySelector('.carrusel-wrapper');
    this.items = document.querySelectorAll('.carrusel-item');
    this.prevBtn = document.querySelector('.carrusel-nav.prev');
    this.nextBtn = document.querySelector('.carrusel-nav.next');
    this.dotsContainer = document.querySelector('.carrusel-dots');
    
    this.currentIndex = 0;
    this.totalItems = this.items.length;
    this.autoplayInterval = null;
    this.autoplayDelay = 4000; // 4 segundos
    
    this.init();
  }
  
  init() {
    if (!this.wrapper || this.totalItems === 0) return;
    
    // Crear dots
    this.createDots();
    
    // Event listeners para navegación
    this.prevBtn.addEventListener('click', () => this.prev());
    this.nextBtn.addEventListener('click', () => this.next());
    
    // Iniciar autoplay
    this.startAutoplay();
    
    // Pausar autoplay al hacer hover
    const carrusel = document.querySelector('.carrusel');
    carrusel.addEventListener('mouseenter', () => this.stopAutoplay());
    carrusel.addEventListener('mouseleave', () => this.startAutoplay());
    
    // Touch support para móviles
    this.addTouchSupport();
  }
  
  createDots() {
    for (let i = 0; i < this.totalItems; i++) {
      const dot = document.createElement('span');
      dot.classList.add('dot');
      if (i === 0) dot.classList.add('active');
      
      dot.addEventListener('click', () => this.goToSlide(i));
      this.dotsContainer.appendChild(dot);
    }
  }
  
  updateDots() {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === this.currentIndex);
    });
  }
  
  goToSlide(index) {
    this.currentIndex = index;
    const offset = -index * 100;
    this.wrapper.style.transform = `translateX(${offset}%)`;
    this.updateDots();
  }
  
  next() {
    this.currentIndex = (this.currentIndex + 1) % this.totalItems;
    this.goToSlide(this.currentIndex);
  }
  
  prev() {
    this.currentIndex = (this.currentIndex - 1 + this.totalItems) % this.totalItems;
    this.goToSlide(this.currentIndex);
  }
  
  startAutoplay() {
    this.autoplayInterval = setInterval(() => this.next(), this.autoplayDelay);
  }
  
  stopAutoplay() {
    if (this.autoplayInterval) {
      clearInterval(this.autoplayInterval);
    }
  }
  
  addTouchSupport() {
    let startX = 0;
    let currentX = 0;
    let isDragging = false;
    
    const carrusel = document.querySelector('.carrusel');
    
    carrusel.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      isDragging = true;
      this.stopAutoplay();
    });
    
    carrusel.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      currentX = e.touches[0].clientX;
    });
    
    carrusel.addEventListener('touchend', () => {
      if (!isDragging) return;
      isDragging = false;
      
      const diff = startX - currentX;
      
      if (Math.abs(diff) > 50) { // Umbral mínimo de 50px
        if (diff > 0) {
          this.next();
        } else {
          this.prev();
        }
      }
      
      this.startAutoplay();
    });
  }
}


// MENÚ MÓVIL

class MobileMenu {
  constructor() {
    this.menuToggle = document.querySelector('.menu-toggle');
    this.navMenu = document.querySelector('.nav-menu');
    this.navLinks = document.querySelectorAll('.nav-menu a');
    
    this.init();
  }
  
  init() {
    if (!this.menuToggle) return;
    
    // Toggle menu al hacer click en hamburguesa
    this.menuToggle.addEventListener('click', () => this.toggleMenu());
    
    // Cerrar menu al hacer click en un enlace
    this.navLinks.forEach(link => {
      link.addEventListener('click', () => this.closeMenu());
    });
    
    // Cerrar menu al hacer click fuera
    document.addEventListener('click', (e) => {
      if (!e.target.closest('header')) {
        this.closeMenu();
      }
    });
  }
  
  toggleMenu() {
    this.navMenu.classList.toggle('active');
    this.menuToggle.classList.toggle('active');
  }
  
  closeMenu() {
    this.navMenu.classList.remove('active');
    this.menuToggle.classList.remove('active');
  }
}


// SCROLL SUAVE

class SmoothScroll {
  constructor() {
    this.init();
  }
  
  init() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        
        // Ignorar el # solo
        if (href === '#') return;
        
        e.preventDefault();
        
        const target = document.querySelector(href);
        if (target) {
          const headerHeight = document.querySelector('header').offsetHeight;
          const targetPosition = target.offsetTop - headerHeight;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }
}


// ANIMACIONES AL HACER SCROLL

class ScrollAnimations {
  constructor() {
    this.init();
  }
  
  init() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    // Observar secciones
    document.querySelectorAll('section').forEach(section => {
      section.style.opacity = '0';
      observer.observe(section);
    });
  }
}

// FORMULARIO DE CONTACTO

class ContactForm {
  constructor() {
    this.form = document.querySelector('.formulario-contacto');
    this.init();
  }
  
  init() {
    if (!this.form) return;
    
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSubmit();
    });
  }
  
  handleSubmit() {
    const formData = new FormData(this.form);
    const data = Object.fromEntries(formData);
    
    // Aquí podrías enviar los datos a un servidor
    console.log('Datos del formulario:', data);
    
    // Mostrar mensaje de éxito
    alert('¡Gracias por contactarnos! Te responderemos pronto.');
    
    // Limpiar formulario
    this.form.reset();
  }
}

// HEADER CON EFECTO AL HACER SCROLL

class StickyHeader {
  constructor() {
    this.header = document.querySelector('header');
    this.lastScroll = 0;
    this.init();
  }
  
  init() {
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;
      
      if (currentScroll > 100) {
        this.header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
      } else {
        this.header.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.12)';
      }
      
      this.lastScroll = currentScroll;
    });
  }
}


// INICIALIZACIÓN

document.addEventListener('DOMContentLoaded', () => {
  // Inicializar componentes
  new Carrusel();
  new MobileMenu();
  new SmoothScroll();
  new ScrollAnimations();
  new ContactForm();
  new StickyHeader();
  
  console.log('🎉 Maxcoffee sitio web cargado correctamente');
});

// OPTIMIZACIÓN DE RENDIMIENTO


// Lazy loading para imágenes
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        img.classList.add('loaded');
        imageObserver.unobserve(img);
      }
    });
  });
  
  document.querySelectorAll('img').forEach(img => {
    imageObserver.observe(img);
  });
}
