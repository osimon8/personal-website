// HTML partials as template strings (avoids CORS issues with static files)
const partials = {
    nav: `<nav class="bg-gray-950 border-b border-cyan-500/20 sticky top-0 z-50 backdrop-blur-sm">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
            <div class="flex-shrink-0">
                <a href="index.html" class="text-2xl font-bold text-cyan-400">Owen Simon</a>
            </div>
            <div class="hidden md:block">
                <div class="ml-10 flex items-baseline space-x-8">
                    <a href="index.html" class="nav-link text-gray-400 hover:text-cyan-400 transition px-3 py-2" data-page="index">Home</a>
                    <a href="projects.html" class="nav-link text-gray-400 hover:text-cyan-400 transition px-3 py-2" data-page="projects">Projects</a>
                    <a href="astrophotography.html" class="nav-link text-gray-400 hover:text-cyan-400 transition px-3 py-2" data-page="astrophotography">Astrophotography</a>
                </div>
            </div>
            <!-- Mobile menu button -->
            <div class="md:hidden">
                <button id="mobile-menu-button" class="text-gray-400 hover:text-cyan-400 focus:outline-none">
                    <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
                    </svg>
                </button>
            </div>
        </div>
    </div>
    <!-- Mobile menu -->
    <div id="mobile-menu" class="hidden md:hidden border-t border-cyan-500/20">
        <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="index.html" class="nav-link-mobile block text-gray-400 hover:bg-gray-800/50 hover:text-cyan-400 px-3 py-2 rounded" data-page="index">Home</a>
            <a href="projects.html" class="nav-link-mobile block text-gray-400 hover:bg-gray-800/50 hover:text-cyan-400 px-3 py-2 rounded" data-page="projects">Projects</a>
            <a href="astrophotography.html" class="nav-link-mobile block text-gray-400 hover:bg-gray-800/50 hover:text-cyan-400 px-3 py-2 rounded" data-page="astrophotography">Astrophotography</a>
        </div>
    </div>
</nav>`,

    footer: `<footer class="bg-gray-950 border-t border-cyan-500/20 text-gray-400 py-8">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
            <p>&copy; 2025 Owen Simon. All rights reserved.</p>
            <div class="mt-4 space-x-4">
                <a href="https://github.com/osimon8" class="hover:text-cyan-400 transition">GitHub</a>
                <a href="https://www.linkedin.com/in/owen-simon-b09857164/" class="hover:text-cyan-400 transition">LinkedIn</a>
                <a href="https://x.com/goodolflip" class="hover:text-cyan-400 transition">Twitter</a>
            </div>
        </div>
    </div>
</footer>`
};

// Load partials into placeholders
function loadPartials() {
    const navPlaceholder = document.getElementById('nav-placeholder');
    const footerPlaceholder = document.getElementById('footer-placeholder');

    if (navPlaceholder) {
        navPlaceholder.innerHTML = partials.nav;
    }

    if (footerPlaceholder) {
        footerPlaceholder.innerHTML = partials.footer;
    }
}

// Highlight active navigation link based on current page
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop().replace('.html', '') || 'index';

    // Desktop nav
    document.querySelectorAll('.nav-link').forEach(link => {
        const page = link.getAttribute('data-page');
        if (page === currentPage) {
            link.classList.remove('text-gray-400');
            link.classList.add('text-cyan-400', 'font-medium', 'border-b-2', 'border-cyan-400');
        }
    });

    // Mobile nav
    document.querySelectorAll('.nav-link-mobile').forEach(link => {
        const page = link.getAttribute('data-page');
        if (page === currentPage) {
            link.classList.remove('text-gray-400');
            link.classList.add('text-cyan-400', 'font-medium', 'bg-gray-800/50');
        }
    });
}

// Initialize partials when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Load partials
    loadPartials();

    // Set active navigation link after nav is loaded
    setActiveNavLink();

    // Initialize mobile menu toggle after nav is loaded
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
});
