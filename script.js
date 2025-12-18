// ========================================
//   ELNSHAR TRADING - COMPLETE JAVASCRIPT
//   Developed by AAA Hub
// ========================================

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ========== NAVBAR SCROLL EFFECT ==========
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ========== MOBILE MENU TOGGLE ==========
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navbarMenu = document.querySelector('.navbar-menu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navbarMenu.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
        
        // Change icon
        if (navbarMenu.classList.contains('active')) {
            mobileMenuToggle.innerHTML = '<i class="fas fa-times"></i>';
        } else {
            mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
    
    // Close menu when clicking on a link
    const menuLinks = document.querySelectorAll('.navbar-menu a');
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbarMenu.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
}

// ========== DARK MODE TOGGLE ==========
const themeToggle = document.querySelector('.theme-toggle');
const body = document.body;

// Check saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
} else {
    if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        
        if (body.classList.contains('dark-mode')) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('theme', 'dark');
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('theme', 'light');
        }
    });
}

// ========== LANGUAGE SWITCHER ==========
function switchLanguage() {
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage.includes('-en.html')) {
        const arabicPage = currentPage.replace('-en.html', '.html');
        window.location.href = arabicPage;
    } else if (currentPage.includes('.html')) {
        const englishPage = currentPage.replace('.html', '-en.html');
        window.location.href = englishPage;
    } else {
        // Default case
        window.location.href = 'index.html';
    }
}

// Add event listener to language toggle button
const langToggle = document.querySelector('.lang-toggle');
if (langToggle) {
    langToggle.addEventListener('click', switchLanguage);
}

// ========== SCROLL TO TOP BUTTON ==========
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.className = 'scroll-top-btn';
scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ========== ANIMATED COUNTER FOR STATS ==========
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };

    updateCounter();
}

// Intersection Observer for stats animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(num => {
                // Only animate if not already animated
                if (num.textContent === '0' || num.textContent === num.getAttribute('data-target')) {
                    num.textContent = '0';
                    animateCounter(num);
                }
            });
            // Don't unobserve so it can re-animate on scroll
        }
    });
}, { threshold: 0.3 });

// Observe all stat sections
const statsSections = document.querySelectorAll('.stats-grid');
statsSections.forEach(section => {
    if (section) {
        statsObserver.observe(section);
    }
});

// ========== WHATSAPP FLOATING BUTTON ==========
const whatsappBtn = document.createElement('a');
whatsappBtn.href = 'https://wa.me/201025842747';
whatsappBtn.target = '_blank';
whatsappBtn.className = 'whatsapp-float';
whatsappBtn.innerHTML = '<i class="fab fa-whatsapp"></i>';
whatsappBtn.setAttribute('aria-label', 'WhatsApp');
document.body.appendChild(whatsappBtn);

// ========== FORM SUBMISSION ==========
const contactForms = document.querySelectorAll('.contact-form');
contactForms.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form language
        const isArabic = document.documentElement.lang === 'ar';
        const message = isArabic 
            ? 'شكراً لتواصلك معنا! سنرد عليك في أقرب وقت ممكن.' 
            : 'Thank you for contacting us! We will reply to you as soon as possible.';
        
        alert(message);
        form.reset();
    });
});

// ========== SCROLL ANIMATIONS ==========
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.feature-card, .course-card, .testimonial-card, .stat-card');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        
        if (elementTop < window.innerHeight - 100 && elementBottom > 0) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Initial setup for animated elements
document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.feature-card, .course-card, .testimonial-card, .stat-card');
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease-out';
    });
});

window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// ========== VIDEO AUTOPLAY FIX ==========
document.addEventListener('DOMContentLoaded', () => {
    const videos = document.querySelectorAll('.hero-video');
    videos.forEach(video => {
        video.play().catch(error => {
            console.log('Video autoplay prevented:', error);
        });
    });
});

// ========== ACTIVE MENU ITEM HIGHLIGHT ==========
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop();
    const menuLinks = document.querySelectorAll('.navbar-menu a');
    
    menuLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
});

// ========== FAQ ACCORDION (for blog page) ==========
document.addEventListener('DOMContentLoaded', () => {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        if (question && answer) {
            // Initially hide all answers
            answer.style.maxHeight = '0';
            answer.style.overflow = 'hidden';
            answer.style.transition = 'max-height 0.3s ease';
            
            question.addEventListener('click', () => {
                const isOpen = answer.style.maxHeight !== '0px' && answer.style.maxHeight !== '';
                
                // Close all other items
                faqItems.forEach(otherItem => {
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    const otherQuestion = otherItem.querySelector('.faq-question');
                    if (otherAnswer && otherItem !== item) {
                        otherAnswer.style.maxHeight = '0';
                        otherQuestion.classList.remove('active');
                    }
                });
                
                // Toggle current item
                if (isOpen) {
                    answer.style.maxHeight = '0';
                    question.classList.remove('active');
                } else {
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                    question.classList.add('active');
                }
            });
        }
    });
});

// ========== PERFORMANCE OPTIMIZATION ==========
// Debounce function for scroll events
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

// Apply debounce to scroll animations
const debouncedAnimateOnScroll = debounce(animateOnScroll, 50);
window.addEventListener('scroll', debouncedAnimateOnScroll);

// ========== SMOOTH TRANSITIONS ==========
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ========== CONSOLE LOG ==========
console.log('%c🚀 Elnshar Trading Website', 'color: #DC2626; font-size: 20px; font-weight: bold;');
console.log('%c💻 Developed by AAA Hub', 'color: #000000; font-size: 14px;');
console.log('%c🌐 All Rights Reserved © 2025', 'color: #6B7280; font-size: 12px;');
