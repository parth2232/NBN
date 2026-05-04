/**
 * SCROLL ANIMATIONS
 * Triggers animations as elements enter viewport
 */

document.addEventListener('componentsLoaded', () => {
    initScrollAnimations();
    initParallax();
    initTimelineProgress();
});

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const animatedElements = [
        '.reveal-text',
        '.section-header',
        '.timeline-item',
        '.why-card',
        '.stat-card',
        '.testimonial-card',
        '.faq-item',
        '.coverage-text',
        '.coverage-visual'
    ];

    animatedElements.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => {
            scrollObserver.observe(el);
        });
    });
}

function initParallax() {
    const heroGlow1 = document.querySelector('.hero-glow.glow-1');
    const heroGlow2 = document.querySelector('.hero-glow.glow-2');
    const heroGrid = document.querySelector('.hero-grid');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroHeight = window.innerHeight;
        
        if (scrolled < heroHeight) {
            if (heroGlow1) heroGlow1.style.transform = `translateY(${scrolled * 0.3}px)`;
            if (heroGlow2) heroGlow2.style.transform = `translateY(${scrolled * 0.5}px)`;
            if (heroGrid) heroGrid.style.transform = `translateY(${scrolled * 0.2}px)`;
        }
    });
}

function initTimelineProgress() {
    const timeline = document.querySelector('.process-timeline');
    const progress = document.getElementById('timelineProgress');
    
    if (!timeline || !progress) return;

    window.addEventListener('scroll', () => {
        const rect = timeline.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const timelineHeight = timeline.offsetHeight;
        
        if (rect.top < viewportHeight && rect.bottom > 0) {
            const scrolled = viewportHeight - rect.top;
            const total = viewportHeight + timelineHeight;
            const progressPercent = Math.min(100, Math.max(0, (scrolled / total) * 100));
            progress.style.height = `${progressPercent}%`;
        }
    });
}