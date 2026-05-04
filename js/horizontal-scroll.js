/**
 * HORIZONTAL SCROLL
 * Apple-style sticky horizontal scroll for services
 */

document.addEventListener('componentsLoaded', () => {
    initHorizontalScroll();
});

function initHorizontalScroll() {
    const horizontalSection = document.querySelector('.horizontal-section');
    const horizontalTrack = document.getElementById('horizontalTrack');
    const progressBar = document.querySelector('.progress-bar');
    const progressCurrent = document.getElementById('progressCurrent');

    if (!horizontalTrack || !horizontalSection || window.innerWidth <= 768) return;

    let scrollDistance = 0;

    const calculateScroll = () => {
        const trackWidth = horizontalTrack.scrollWidth;
        const viewportWidth = window.innerWidth;
        scrollDistance = trackWidth - viewportWidth + 120;
        horizontalSection.style.height = `${scrollDistance + window.innerHeight}px`;
    };

    calculateScroll();
    window.addEventListener('resize', calculateScroll);

    window.addEventListener('scroll', () => {
        const sectionRect = horizontalSection.getBoundingClientRect();
        const sectionTop = sectionRect.top;
        const sectionHeight = horizontalSection.offsetHeight;
        const viewportHeight = window.innerHeight;
        
        if (sectionTop <= 0 && sectionTop > -(sectionHeight - viewportHeight)) {
            const progress = Math.abs(sectionTop) / (sectionHeight - viewportHeight);
            const translateX = -progress * scrollDistance;
            
            horizontalTrack.style.transform = `translateX(${translateX}px)`;
            
            if (progressBar) {
                progressBar.style.setProperty('--progress', `${progress * 100}%`);
            }
            
            if (progressCurrent) {
                const totalPanels = 6;
                const currentPanel = Math.min(totalPanels, Math.ceil(progress * totalPanels) + 1);
                progressCurrent.textContent = String(currentPanel).padStart(2, '0');
            }
        }
    });
}