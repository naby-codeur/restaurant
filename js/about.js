// About Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initCounterAnimations();
    initTimelineAnimations();
    initTeamAnimations();
    initScrollAnimations();
});

// Counter Animations
function initCounterAnimations() {
    const counters = document.querySelectorAll('.counter');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

function animateCounter(counter) {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
        if (current < target) {
            current += increment;
            counter.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = target;
        }
    };

    updateCounter();
}

// Timeline Animations
function initTimelineAnimations() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                timelineObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    timelineItems.forEach(item => {
        timelineObserver.observe(item);
    });
}

// Team Member Animations
function initTeamAnimations() {
    const teamMembers = document.querySelectorAll('.team-member');
    
    teamMembers.forEach(member => {
        const image = member.querySelector('.member-image img');
        const overlay = member.querySelector('.member-overlay');
        
        member.addEventListener('mouseenter', function() {
            gsap.to(image, { scale: 1.1, duration: 0.3 });
            gsap.to(overlay, { opacity: 1, duration: 0.3 });
        });
        
        member.addEventListener('mouseleave', function() {
            gsap.to(image, { scale: 1, duration: 0.3 });
            gsap.to(overlay, { opacity: 0, duration: 0.3 });
        });
    });
}

// Scroll Animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.fade-in-up, .slide-in-left, .slide-in-right');
    
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(element => {
        scrollObserver.observe(element);
    });
}

// Parallax Effect for Hero
function initParallaxEffect() {
    const hero = document.querySelector('.about-hero');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        if (hero) {
            hero.style.transform = `translateY(${rate}px)`;
        }
    });
}

// Value Items Hover Effects
function initValueHoverEffects() {
    const valueItems = document.querySelectorAll('.value-item');
    
    valueItems.forEach(item => {
        const icon = item.querySelector('.value-icon');
        
        item.addEventListener('mouseenter', function() {
            gsap.to(icon, { 
                scale: 1.1, 
                rotation: 5,
                duration: 0.3,
                ease: "back.out(1.7)"
            });
        });
        
        item.addEventListener('mouseleave', function() {
            gsap.to(icon, { 
                scale: 1, 
                rotation: 0,
                duration: 0.3,
                ease: "back.out(1.7)"
            });
        });
    });
}

// Chef Badge Animation
function initChefBadgeAnimation() {
    const chefBadge = document.querySelector('.chef-badge');
    
    if (chefBadge) {
        // Pulsing animation
        gsap.to(chefBadge, {
            scale: 1.05,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "power2.inOut"
        });
    }
}

// Achievement Badges Animation
function initAchievementAnimations() {
    const achievements = document.querySelectorAll('.achievement');
    
    achievements.forEach((achievement, index) => {
        gsap.from(achievement, {
            x: -50,
            opacity: 0,
            duration: 0.6,
            delay: index * 0.1,
            ease: "back.out(1.7)"
        });
    });
}

// Story Stats Animation
function initStoryStatsAnimation() {
    const statItems = document.querySelectorAll('.stat-item');
    
    statItems.forEach((item, index) => {
        item.addEventListener('mouseenter', function() {
            gsap.to(item, {
                y: -10,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        item.addEventListener('mouseleave', function() {
            gsap.to(item, {
                y: 0,
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });
}

// Initialize all animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initParallaxEffect();
    initValueHoverEffects();
    initChefBadgeAnimation();
    initAchievementAnimations();
    initStoryStatsAnimation();
});

// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add CSS for animations
const animationStyles = `
    .timeline-item {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease-out;
    }
    
    .timeline-item.animate {
        opacity: 1;
        transform: translateY(0);
    }
    
    .timeline-item:nth-child(odd).animate {
        animation: slideInLeft 0.6s ease-out;
    }
    
    .timeline-item:nth-child(even).animate {
        animation: slideInRight 0.6s ease-out;
    }
    
    @keyframes slideInLeft {
        from {
            opacity: 0;
            transform: translateX(-50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    .team-member {
        transition: all 0.3s ease;
    }
    
    .value-item {
        transition: all 0.3s ease;
    }
    
    .stat-item {
        transition: all 0.3s ease;
    }
    
    .achievement {
        transition: all 0.3s ease;
    }
    
    .chef-badge {
        animation: pulse 2s ease-in-out infinite;
    }
    
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
    }
    
    .member-overlay {
        transition: all 0.3s ease;
    }
    
    .social-links a {
        transition: all 0.3s ease;
    }
    
    .social-links a:hover {
        transform: translateY(-3px) scale(1.1);
    }
    
    .value-icon {
        transition: all 0.3s ease;
    }
    
    .value-icon:hover {
        transform: scale(1.1) rotate(5deg);
    }
    
    .timeline-year {
        transition: all 0.3s ease;
    }
    
    .timeline-item:hover .timeline-year {
        transform: scale(1.05);
        box-shadow: 0 8px 25px rgba(212, 175, 55, 0.4);
    }
    
    .timeline-content {
        transition: all 0.3s ease;
    }
    
    .timeline-item:hover .timeline-content {
        transform: translateY(-5px);
        box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
    }
    
    /* Responsive animations */
    @media (max-width: 768px) {
        .timeline-item:nth-child(odd).animate,
        .timeline-item:nth-child(even).animate {
            animation: fadeInUp 0.6s ease-out;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    }
`;

// Inject animation styles
const animationStyleSheet = document.createElement('style');
animationStyleSheet.textContent = animationStyles;
document.head.appendChild(animationStyleSheet);

