/**
 * COMPONENT LOADER
 * Loads HTML components into their containers
 */

class ComponentLoader {
    constructor() {
        this.containers = document.querySelectorAll('.component-container');
        this.loadedCount = 0;
        this.totalCount = this.containers.length;
        this.init();
    }

    async init() {
        const loadPromises = Array.from(this.containers).map(container => 
            this.loadComponent(container)
        );

        try {
            await Promise.all(loadPromises);
            this.onAllLoaded();
        } catch (error) {
            console.error('Component loading error:', error);
        }
    }

    async loadComponent(container) {
        const componentName = container.getAttribute('data-component');
        if (!componentName) return;

        try {
            const response = await fetch(`components/${componentName}.html`);
            if (!response.ok) throw new Error(`Failed to load ${componentName}`);
            
            const html = await response.text();
            container.innerHTML = html;
            container.setAttribute('data-loaded', 'true');
            
            this.loadedCount++;
            this.updateProgress();
        } catch (error) {
            console.error(`Error loading ${componentName}:`, error);
            container.innerHTML = `<!-- Failed to load ${componentName} -->`;
        }
    }

    updateProgress() {
        const loader = document.getElementById('loader');
        const fill = loader?.querySelector('.loader-fill');
        if (fill) {
            const progress = (this.loadedCount / this.totalCount) * 100;
            fill.style.width = `${progress}%`;
        }
    }

    onAllLoaded() {
        // Hide loader
        const loader = document.getElementById('loader');
        if (loader) {
            setTimeout(() => {
                loader.classList.add('loaded');
                setTimeout(() => loader.remove(), 600);
            }, 300);
        }

        // Initialize all scripts after components loaded
        document.dispatchEvent(new Event('componentsLoaded'));
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    new ComponentLoader();
});