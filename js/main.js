/**
 * MAIN SCRIPT
 * Initializes after components are loaded
 */

document.addEventListener('componentsLoaded', () => {
    initNavbar();
    initMobileMenu();
    initSmoothScroll();
    initCounters();
    initContactForm();
    initFAQ();
});

// ========== NAVBAR ==========
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ========== MOBILE MENU ==========
function initMobileMenu() {
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.querySelector('.nav-menu');
    if (!mobileToggle || !navMenu) return;

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileToggle.classList.toggle('active');
    });

    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// ========== SMOOTH SCROLL ==========
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offset = 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========== ANIMATED COUNTERS ==========
function initCounters() {
    const animateCounter = (element) => {
        const target = parseInt(element.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };

        updateCounter();
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-number').forEach(stat => {
        counterObserver.observe(stat);
    });
}

// ========== CONTACT FORM ==========
// ========== CONTACT FORM ==========
// ========== CONTACT FORM ==========
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const button = contactForm.querySelector('button[type="submit"]');
        const statusEl = document.getElementById('formStatus');
        const originalHTML = button.innerHTML;

        // Loading state
        button.disabled = true;
        button.innerHTML = '<span class="btn-text">Sending...</span>';
        if (statusEl) {
            statusEl.textContent = '';
            statusEl.className = 'form-status';
        }

        try {
            const formData = new FormData(contactForm);
            const payload = Object.fromEntries(formData);

            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            const result = await response.json();

            if (response.ok && result.success) {
                // Success
                button.innerHTML = '<span class="btn-text">✓ Message Sent!</span>';
                button.style.background = 'linear-gradient(135deg, #00c853, #00ffaa)';

                if (statusEl) {
                    statusEl.textContent = 'Thanks! We\'ll respond within 24 hours.';
                    statusEl.className = 'form-status success';
                }

                setTimeout(() => {
                    contactForm.reset();
                    button.innerHTML = originalHTML;
                    button.style.background = '';
                    button.disabled = false;
                    if (statusEl) {
                        statusEl.textContent = '';
                        statusEl.className = 'form-status';
                    }
                }, 4500);
            } else {
                throw new Error(result.message || 'Submission failed');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            button.innerHTML = '<span class="btn-text">✗ Failed — Try Again</span>';
            button.style.background = 'linear-gradient(135deg, #d32f2f, #ff5252)';

            if (statusEl) {
                statusEl.textContent = 'Something went wrong. Please call us directly or try again.';
                statusEl.className = 'form-status error';
            }

            setTimeout(() => {
                button.innerHTML = originalHTML;
                button.style.background = '';
                button.disabled = false;
            }, 4000);
        }
    });
}

// ========== FAQ ACCORDION ==========
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (!question) return;
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all
            faqItems.forEach(i => i.classList.remove('active'));
            
            // Open clicked if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}