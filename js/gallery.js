// Gallery Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initGalleryFilters();
    initLightbox();
    initGallerySwiper();
    initGalleryAnimations();
    initLazyLoading();
});

// Gallery Filter Functionality
function initGalleryFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter gallery items
            filterGalleryItems(filter, galleryItems);
        });
    });
}

function filterGalleryItems(filter, items) {
    // Add loading state
    items.forEach(item => {
        item.classList.add('loading');
    });

    setTimeout(() => {
        if (filter === 'all') {
            // Show all items
            items.forEach(item => {
                item.classList.remove('hidden');
                item.style.display = 'block';
            });
        } else {
            // Hide all items first
            items.forEach(item => {
                item.classList.add('hidden');
                item.style.display = 'none';
            });
            
            // Show filtered items
            const filteredItems = document.querySelectorAll(`[data-category="${filter}"]`);
            filteredItems.forEach(item => {
                item.classList.remove('hidden');
                item.style.display = 'block';
            });
        }
        
        // Remove loading state
        items.forEach(item => {
            item.classList.remove('loading');
        });
        
        // Re-initialize animations
        initGalleryAnimations();
    }, 300);
}

// Lightbox Functionality
function initLightbox() {
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDescription = document.getElementById('lightbox-description');
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');
    
    let currentImageIndex = 0;
    let images = [];

    // Get all gallery images
    const galleryButtons = document.querySelectorAll('.gallery-btn');
    galleryButtons.forEach((button, index) => {
        images.push({
            src: button.getAttribute('data-src'),
            title: button.getAttribute('data-title'),
            description: button.closest('.gallery-item').querySelector('.gallery-info p').textContent
        });
    });

    // Open lightbox
    galleryButtons.forEach((button, index) => {
        button.addEventListener('click', function() {
            currentImageIndex = index;
            openLightbox();
        });
    });

    function openLightbox() {
        const currentImage = images[currentImageIndex];
        lightboxImage.src = currentImage.src;
        lightboxTitle.textContent = currentImage.title;
        lightboxDescription.textContent = currentImage.description;
        
        lightboxModal.classList.add('show');
        document.body.style.overflow = 'hidden';
        
        // Add keyboard navigation
        document.addEventListener('keydown', handleKeydown);
    }

    function closeLightbox() {
        lightboxModal.classList.remove('show');
        document.body.style.overflow = 'auto';
        document.removeEventListener('keydown', handleKeydown);
    }

    function showNextImage() {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        updateLightboxImage();
    }

    function showPrevImage() {
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
        updateLightboxImage();
    }

    function updateLightboxImage() {
        const currentImage = images[currentImageIndex];
        lightboxImage.style.opacity = '0';
        
        setTimeout(() => {
            lightboxImage.src = currentImage.src;
            lightboxTitle.textContent = currentImage.title;
            lightboxDescription.textContent = currentImage.description;
            lightboxImage.style.opacity = '1';
        }, 200);
    }

    function handleKeydown(e) {
        switch(e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                showPrevImage();
                break;
            case 'ArrowRight':
                showNextImage();
                break;
        }
    }

    // Event listeners
    closeBtn.addEventListener('click', closeLightbox);
    nextBtn.addEventListener('click', showNextImage);
    prevBtn.addEventListener('click', showPrevImage);
    
    // Close on overlay click
    lightboxModal.addEventListener('click', function(e) {
        if (e.target === lightboxModal) {
            closeLightbox();
        }
    });
}

// Gallery Swiper
function initGallerySwiper() {
    if (document.querySelector('.gallery-swiper')) {
        const swiper = new Swiper('.gallery-swiper', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                }
            }
        });
    }
}

// Gallery Animations
function initGalleryAnimations() {
    const galleryItems = document.querySelectorAll('.gallery-item:not(.hidden)');
    
    // Reset animations
    galleryItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
    });
    
    // Animate items with stagger
    galleryItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.transition = 'all 0.6s ease-out';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Lazy Loading for Images
function initLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }
}

// Image Zoom Effect
function initImageZoom() {
    const galleryImages = document.querySelectorAll('.gallery-image img');
    
    galleryImages.forEach(img => {
        img.addEventListener('mouseenter', function() {
            gsap.to(this, { scale: 1.1, duration: 0.3 });
        });
        
        img.addEventListener('mouseleave', function() {
            gsap.to(this, { scale: 1, duration: 0.3 });
        });
    });
}

// Parallax Effect for Hero
function initParallaxEffect() {
    const hero = document.querySelector('.gallery-hero');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        if (hero) {
            hero.style.transform = `translateY(${rate}px)`;
        }
    });
}

// Gallery Search Functionality
function initGallerySearch() {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Rechercher dans la galerie...';
    searchInput.className = 'gallery-search';
    
    const filtersSection = document.querySelector('.gallery-filters .container');
    filtersSection.appendChild(searchInput);
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const galleryItems = document.querySelectorAll('.gallery-item');
        
        galleryItems.forEach(item => {
            const title = item.querySelector('h3').textContent.toLowerCase();
            const description = item.querySelector('p').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || description.includes(searchTerm)) {
                item.style.display = 'block';
                item.classList.remove('hidden');
            } else {
                item.style.display = 'none';
                item.classList.add('hidden');
            }
        });
    });
}

// Fullscreen Mode
function initFullscreenMode() {
    const lightboxImage = document.getElementById('lightbox-image');
    
    if (lightboxImage) {
        lightboxImage.addEventListener('dblclick', function() {
            if (document.fullscreenElement) {
                document.exitFullscreen();
            } else {
                this.requestFullscreen();
            }
        });
    }
}

// Image Download Functionality
function initImageDownload() {
    const lightboxModal = document.getElementById('lightbox-modal');
    
    if (lightboxModal) {
        const downloadBtn = document.createElement('button');
        downloadBtn.className = 'download-btn';
        downloadBtn.innerHTML = '<i class="fas fa-download"></i>';
        downloadBtn.title = 'Télécharger l\'image';
        
        const lightboxOverlay = lightboxModal.querySelector('.lightbox-overlay');
        lightboxOverlay.appendChild(downloadBtn);
        
        downloadBtn.addEventListener('click', function() {
            const lightboxImage = document.getElementById('lightbox-image');
            const link = document.createElement('a');
            link.href = lightboxImage.src;
            link.download = lightboxImage.alt || 'image';
            link.click();
        });
    }
}

// Social Share Functionality
function initSocialShare() {
    const lightboxModal = document.getElementById('lightbox-modal');
    
    if (lightboxModal) {
        const shareBtn = document.createElement('button');
        shareBtn.className = 'share-btn';
        shareBtn.innerHTML = '<i class="fas fa-share-alt"></i>';
        shareBtn.title = 'Partager l\'image';
        
        const lightboxOverlay = lightboxModal.querySelector('.lightbox-overlay');
        lightboxOverlay.appendChild(shareBtn);
        
        shareBtn.addEventListener('click', function() {
            const lightboxImage = document.getElementById('lightbox-image');
            const title = document.getElementById('lightbox-title').textContent;
            
            if (navigator.share) {
                navigator.share({
                    title: title,
                    text: 'Découvrez cette image du restaurant Le Gourmet',
                    url: lightboxImage.src
                });
            } else {
                // Fallback: copy to clipboard
                navigator.clipboard.writeText(lightboxImage.src).then(() => {
                    showNotification('Lien copié dans le presse-papiers', 'success');
                });
            }
        });
    }
}

// Initialize additional features
document.addEventListener('DOMContentLoaded', function() {
    initImageZoom();
    initParallaxEffect();
    initGallerySearch();
    initFullscreenMode();
    initImageDownload();
    initSocialShare();
});

// Add CSS for additional features
const additionalStyles = `
    .gallery-search {
        width: 100%;
        max-width: 400px;
        margin: 1rem auto 0;
        padding: 12px 20px;
        border: 2px solid var(--light-gray);
        border-radius: 50px;
        font-size: 1rem;
        transition: var(--transition);
    }
    
    .gallery-search:focus {
        outline: none;
        border-color: var(--primary-color);
        box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.1);
    }
    
    .download-btn,
    .share-btn {
        position: absolute;
        top: 20px;
        background: rgba(255, 255, 255, 0.2);
        border: none;
        color: var(--white);
        width: 40px;
        height: 40px;
        border-radius: 50%;
        cursor: pointer;
        transition: var(--transition);
        z-index: 10001;
    }
    
    .download-btn {
        right: 60px;
    }
    
    .share-btn {
        right: 20px;
    }
    
    .download-btn:hover,
    .share-btn:hover {
        background: var(--primary-color);
        transform: scale(1.1);
    }
    
    .lightbox-image {
        transition: opacity 0.3s ease;
    }
    
    .gallery-item {
        transition: all 0.3s ease;
    }
    
    .gallery-item:hover {
        transform: translateY(-5px);
    }
    
    .gallery-overlay {
        transition: all 0.3s ease;
    }
    
    .gallery-btn {
        transition: all 0.3s ease;
    }
    
    .gallery-btn:hover {
        transform: scale(1.1);
    }
    
    @media (max-width: 768px) {
        .download-btn,
        .share-btn {
            width: 35px;
            height: 35px;
            top: 15px;
        }
        
        .download-btn {
            right: 50px;
        }
        
        .share-btn {
            right: 15px;
        }
    }
`;

// Inject additional styles
const additionalStyleSheet = document.createElement('style');
additionalStyleSheet.textContent = additionalStyles;
document.head.appendChild(additionalStyleSheet);

