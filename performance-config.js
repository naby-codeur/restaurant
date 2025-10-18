// Configuration des performances pour le site restaurant Le Gourmet

const PerformanceConfig = {
    // Configuration du lazy loading
    lazyLoading: {
        enabled: true,
        threshold: 0.1,
        rootMargin: '50px'
    },
    
    // Configuration des animations
    animations: {
        // Désactiver les animations si l'utilisateur préfère les réduire
        respectReducedMotion: true,
        // Délai entre les animations (ms)
        staggerDelay: 100,
        // Durée des animations (ms)
        duration: 600
    },
    
    // Configuration des images
    images: {
        // Format préféré pour les images
        preferredFormat: 'webp',
        // Qualité de compression (0-100)
        quality: 85,
        // Tailles d'images responsive
        breakpoints: {
            mobile: 480,
            tablet: 768,
            desktop: 1200
        }
    },
    
    // Configuration du cache
    cache: {
        // Durée du cache en secondes
        duration: 3600, // 1 heure
        // Clés de cache pour les données
        keys: {
            menu: 'restaurant_menu',
            reservations: 'restaurant_reservations',
            contact: 'restaurant_contact'
        }
    },
    
    // Configuration des API
    api: {
        // Timeout des requêtes (ms)
        timeout: 10000,
        // Retry des requêtes échouées
        retryAttempts: 3,
        // Délai entre les tentatives (ms)
        retryDelay: 1000
    },
    
    // Configuration des formulaires
    forms: {
        // Validation en temps réel
        realTimeValidation: true,
        // Délai de validation (ms)
        validationDelay: 300,
        // Sauvegarde automatique des brouillons
        autoSave: true,
        // Intervalle de sauvegarde (ms)
        autoSaveInterval: 30000 // 30 secondes
    },
    
    // Configuration des notifications
    notifications: {
        // Durée d'affichage (ms)
        duration: 5000,
        // Position sur l'écran
        position: 'top-right',
        // Animation d'entrée/sortie
        animation: 'slide'
    },
    
    // Configuration du monitoring
    monitoring: {
        // Activer le monitoring des performances
        enabled: true,
        // Seuil de performance (ms)
        performanceThreshold: 1000,
        // Seuil d'erreur
        errorThreshold: 0.1
    }
};

// Fonction pour initialiser les optimisations de performance
function initPerformanceOptimizations() {
    // Vérifier les préférences de l'utilisateur
    if (PerformanceConfig.animations.respectReducedMotion) {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) {
            document.documentElement.style.setProperty('--animation-duration', '0.01ms');
            document.documentElement.style.setProperty('--transition-duration', '0.01ms');
        }
    }
    
    // Initialiser le lazy loading
    if (PerformanceConfig.lazyLoading.enabled) {
        initLazyLoading();
    }
    
    // Initialiser le monitoring
    if (PerformanceConfig.monitoring.enabled) {
        initPerformanceMonitoring();
    }
    
    // Optimiser les images
    optimizeImages();
    
    // Précharger les ressources critiques
    preloadCriticalResources();
}

// Fonction pour le lazy loading des images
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
        }, {
            threshold: PerformanceConfig.lazyLoading.threshold,
            rootMargin: PerformanceConfig.lazyLoading.rootMargin
        });

        images.forEach(img => imageObserver.observe(img));
    }
}

// Fonction pour optimiser les images
function optimizeImages() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // Ajouter des attributs pour l'optimisation
        img.loading = 'lazy';
        img.decoding = 'async';
        
        // Gérer les erreurs de chargement
        img.addEventListener('error', function() {
            this.style.display = 'none';
            console.warn('Image failed to load:', this.src);
        });
    });
}

// Fonction pour précharger les ressources critiques
function preloadCriticalResources() {
    const criticalResources = [
        'css/style.css',
        'css/animations.css',
        'js/main.js'
    ];
    
    criticalResources.forEach(resource => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = resource;
        link.as = resource.endsWith('.css') ? 'style' : 'script';
        document.head.appendChild(link);
    });
}

// Fonction pour le monitoring des performances
function initPerformanceMonitoring() {
    // Mesurer le temps de chargement
    window.addEventListener('load', function() {
        const loadTime = performance.now();
        
        if (loadTime > PerformanceConfig.monitoring.performanceThreshold) {
            console.warn(`Page load time (${loadTime}ms) exceeds threshold (${PerformanceConfig.monitoring.performanceThreshold}ms)`);
        }
        
        // Envoyer les métriques (dans un vrai projet, envoyer à un service de monitoring)
        sendPerformanceMetrics({
            loadTime: loadTime,
            timestamp: Date.now()
        });
    });
    
    // Surveiller les erreurs JavaScript
    window.addEventListener('error', function(event) {
        console.error('JavaScript error:', event.error);
        
        // Envoyer les erreurs (dans un vrai projet, envoyer à un service de monitoring)
        sendErrorMetrics({
            message: event.error.message,
            filename: event.filename,
            lineno: event.lineno,
            timestamp: Date.now()
        });
    });
}

// Fonction pour envoyer les métriques de performance
function sendPerformanceMetrics(metrics) {
    // Dans un vrai projet, envoyer à un service comme Google Analytics, Sentry, etc.
    console.log('Performance metrics:', metrics);
}

// Fonction pour envoyer les métriques d'erreur
function sendErrorMetrics(error) {
    // Dans un vrai projet, envoyer à un service comme Sentry, LogRocket, etc.
    console.log('Error metrics:', error);
}

// Fonction pour gérer le cache
function getCachedData(key) {
    try {
        const cached = localStorage.getItem(key);
        if (cached) {
            const data = JSON.parse(cached);
            const now = Date.now();
            
            // Vérifier si le cache est encore valide
            if (data.timestamp && (now - data.timestamp) < PerformanceConfig.cache.duration * 1000) {
                return data.value;
            } else {
                // Cache expiré, le supprimer
                localStorage.removeItem(key);
            }
        }
    } catch (error) {
        console.error('Error reading from cache:', error);
    }
    return null;
}

// Fonction pour sauvegarder dans le cache
function setCachedData(key, value) {
    try {
        const data = {
            value: value,
            timestamp: Date.now()
        };
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error('Error writing to cache:', error);
    }
}

// Fonction pour débouncer les fonctions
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

// Fonction pour throttler les fonctions
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Fonction pour optimiser les animations
function optimizeAnimations() {
    // Utiliser requestAnimationFrame pour les animations fluides
    function animate(element, property, start, end, duration) {
        const startTime = performance.now();
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Fonction d'easing (ease-out)
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = start + (end - start) * easeOut;
            
            element.style[property] = current + 'px';
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    }
    
    return { animate };
}

// Fonction pour optimiser les événements
function optimizeEventListeners() {
    // Utiliser la délégation d'événements pour les éléments dynamiques
    document.addEventListener('click', function(event) {
        const target = event.target;
        
        // Gérer les clics sur les boutons de filtre
        if (target.matches('.filter-btn')) {
            handleFilterClick(target);
        }
        
        // Gérer les clics sur les éléments de galerie
        if (target.matches('.gallery-btn')) {
            handleGalleryClick(target);
        }
    });
    
    // Optimiser les événements de scroll
    const optimizedScrollHandler = throttle(function() {
        // Logique de scroll optimisée
        updateScrollEffects();
    }, 16); // ~60fps
    
    window.addEventListener('scroll', optimizedScrollHandler);
}

// Fonction pour mettre à jour les effets de scroll
function updateScrollEffects() {
    const scrollY = window.scrollY;
    
    // Mettre à jour la navbar
    const navbar = document.getElementById('navbar');
    if (navbar) {
        if (scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    // Mettre à jour les animations AOS
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
}

// Initialiser les optimisations au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    initPerformanceOptimizations();
    optimizeEventListeners();
});

// Exporter la configuration pour utilisation dans d'autres fichiers
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PerformanceConfig;
}

