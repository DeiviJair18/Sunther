/**
 * SUNTHER - Modular Interactive Script
 * Handles asynchronous section loading, scroll effects, scroll reveals, 
 * animated statistics, gallery modals, and contact forms.
 */

// List of modular sections to load dynamically
const components = [
    { id: 'navbar-placeholder', path: 'sections/navbar.html' },
    { id: 'hero-placeholder', path: 'sections/hero.html' },
    { id: 'nosotros-placeholder', path: 'sections/nosotros.html' },
    { id: 'productos-placeholder', path: 'sections/productos.html' },
    { id: 'gallery-placeholder', path: 'sections/gallery.html' },
    { id: 'sostenibilidad-placeholder', path: 'sections/sustainability.html' },
    { id: 'stats-placeholder', path: 'sections/stats.html' },
    { id: 'testimonios-placeholder', path: 'sections/testimonios.html' },
    { id: 'contacto-placeholder', path: 'sections/contacto.html' },
    { id: 'footer-placeholder', path: 'sections/footer.html' },
    { id: 'modal-placeholder', path: 'sections/modal.html' }
];

// Async function to load html templates
async function loadComponents() {
    const loadPromises = components.map(async (comp) => {
        const placeholder = document.getElementById(comp.id);
        if (!placeholder) return;
        try {
            const response = await fetch(comp.path);
            if (!response.ok) throw new Error(`Status: ${response.status}`);
            const html = await response.text();
            placeholder.innerHTML = html;
        } catch (error) {
            console.error(`Error loading component ${comp.path}:`, error);
            placeholder.innerHTML = `
                <div class="container py-4 text-center">
                    <div class="alert alert-danger d-inline-block" role="alert">
                        <i class="bi bi-exclamation-triangle-fill me-2"></i>
                        No se pudo cargar la sección: <strong>${comp.id.replace('-placeholder', '')}</strong>.
                    </div>
                </div>
            `;
        }
    });
    
    // Wait for all sections to be injected in the DOM
    await Promise.all(loadPromises);
}

// Initialize application features after elements are rendered
function initApp() {
    
    // --- 1. Programmatic Bootstrap ScrollSpy ---
    // Triggered after sections exist in DOM so heights are calculated correctly
    new bootstrap.ScrollSpy(document.body, {
        target: '#navbarMain',
        offset: 100
    });

    
    // --- 2. Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar-sunther');
    
    function checkScroll() {
        if (!navbar) return;
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    checkScroll();
    window.addEventListener('scroll', checkScroll);
    
    
    // --- 3. Auto-close mobile navbar on link click ---
    const navLinks = document.querySelectorAll('.navbar-sunther .nav-link');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const bsCollapse = navbarCollapse ? new bootstrap.Collapse(navbarCollapse, { toggle: false }) : null;
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse && navbarCollapse.classList.contains('show') && bsCollapse) {
                bsCollapse.hide();
            }
        });
    });


    // --- 4. Scroll Reveal Animation using Intersection Observer ---
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Animates only once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    // --- 5. Animated Statistics Counter ---
    const statNumbers = document.querySelectorAll('.stat-number');
    let animatedStats = false;
    
    function animateCounters() {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            const suffix = stat.getAttribute('data-suffix') || '';
            const duration = 2000; 
            const stepTime = Math.max(Math.floor(duration / target), 15);
            let current = 0;
            
            const increment = target > 100 ? Math.ceil(target / 100) : 1;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                stat.textContent = current + suffix;
            }, stepTime);
        });
    }
    
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animatedStats) {
                    animateCounters();
                    animatedStats = true;
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.3
        });
        
        statsObserver.observe(statsSection);
    }


    // --- 6. Gallery Modal Image Injection ---
    const galleryItems = document.querySelectorAll('.gallery-item');
    const modalImage = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    const galleryModalEl = document.getElementById('galleryModal');
    
    let bsGalleryModal = null;
    if (galleryModalEl) {
        bsGalleryModal = new bootstrap.Modal(galleryModalEl);
    }
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('.gallery-img');
            if (img && modalImage && bsGalleryModal) {
                const src = img.getAttribute('src');
                const alt = img.getAttribute('alt') || 'Prenda de moda sostenible SUNTHER';
                
                modalImage.setAttribute('src', src);
                modalImage.setAttribute('alt', alt);
                
                if (modalCaption) {
                    modalCaption.textContent = alt;
                }
                
                bsGalleryModal.show();
            }
        });
    });


    // --- 7. Contact Form Handle & Fictional Submission ---
    const contactForm = document.getElementById('suntherContactForm');
    const formSuccessAlert = document.getElementById('formSuccessAlert');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Enviando...';
            
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                
                if (formSuccessAlert) {
                    formSuccessAlert.style.display = 'block';
                    formSuccessAlert.classList.add('show');
                    
                    setTimeout(() => {
                        formSuccessAlert.style.display = 'none';
                    }, 5000);
                }
                
                contactForm.reset();
            }, 1200);
        });
    }
}

// Run modular setup on DOM load
document.addEventListener('DOMContentLoaded', async function() {
    await loadComponents();
    initApp();
});
