// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Gallery filtering (for astrophotography page)
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (filterButtons.length > 0 && galleryItems.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');

                // Update active button for new theme
                filterButtons.forEach(btn => {
                    btn.classList.remove('bg-purple-500/20', 'text-purple-300', 'border-purple-500/30');
                    btn.classList.add('bg-gray-800/50', 'text-gray-400', 'border-gray-700');
                });
                this.classList.remove('bg-gray-800/50', 'text-gray-400', 'border-gray-700');
                this.classList.add('bg-purple-500/20', 'text-purple-300', 'border-purple-500/30');

                // Filter gallery items
                galleryItems.forEach(item => {
                    if (filter === 'all') {
                        item.classList.remove('hidden');
                        setTimeout(() => {
                            item.classList.add('fade-in');
                        }, 10);
                    } else {
                        const category = item.getAttribute('data-category');
                        if (category === filter) {
                            item.classList.remove('hidden');
                            setTimeout(() => {
                                item.classList.add('fade-in');
                            }, 10);
                        } else {
                            item.classList.add('hidden');
                            item.classList.remove('fade-in');
                        }
                    }
                });
            });
        });
    }

    // Image modal functionality (for future enhancement)
    const modal = document.getElementById('image-modal');
    const closeModal = document.getElementById('close-modal');

    if (modal && closeModal) {
        galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                // This is a placeholder for future modal functionality
                // You can add full-size image viewing here
                console.log('Gallery item clicked:', this);
            });
        });

        closeModal.addEventListener('click', function() {
            modal.classList.remove('show');
            modal.classList.add('hidden');
        });

        // Close modal on background click
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.classList.remove('show');
                modal.classList.add('hidden');
            }
        });

        // Close modal on Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
                modal.classList.remove('show');
                modal.classList.add('hidden');
            }
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add fade-in animation on scroll (optional enhancement)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements that should fade in
    document.querySelectorAll('.gallery-item, article').forEach(el => {
        observer.observe(el);
    });
});
