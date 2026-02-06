/**
 * Ivan Paredes - Portfolio Scripts
 * Modern interactions and animations
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollAnimations();
    initSmoothScroll();
    initTypingEffect();
    initCertificateModal();
    initLanguageSwitcher();
    initCodeTabs();
});

/**
 * Code Window Tab Switcher
 */
function initCodeTabs() {
    const codeTabs = document.querySelectorAll('.code-tab');
    const codeBlocks = {
        python: document.getElementById('code-python'),
        php: document.getElementById('code-php')
    };
    
    if (!codeTabs.length) return;
    
    codeTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const lang = tab.dataset.lang;
            
            // Update active tab
            codeTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Show/hide code blocks
            Object.keys(codeBlocks).forEach(key => {
                if (codeBlocks[key]) {
                    codeBlocks[key].classList.toggle('hidden', key !== lang);
                }
            });
        });
    });
}

/**
 * Language Switcher functionality
 */
function initLanguageSwitcher() {
    const langSwitcher = document.getElementById('langSwitcher');
    const langCurrent = langSwitcher?.querySelector('.lang-current');
    
    if (!langSwitcher || !langCurrent) return;
    
    // Get saved language or default to English
    let currentLang = localStorage.getItem('portfolio-lang') || 'en';
    
    // Apply initial language
    applyLanguage(currentLang);
    updateLangButton(currentLang);
    
    // Toggle language on click
    langSwitcher.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'es' : 'en';
        localStorage.setItem('portfolio-lang', currentLang);
        applyLanguage(currentLang);
        updateLangButton(currentLang);
    });
    
    function updateLangButton(lang) {
        langCurrent.textContent = lang.toUpperCase();
    }
    
    function applyLanguage(lang) {
        const langData = translations[lang];
        if (!langData) return;
        
        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const value = getNestedValue(langData, key);
            
            if (value) {
                // Check if element has child elements that should be preserved (like links)
                if (element.querySelector('a, strong')) {
                    // For elements with HTML content, use innerHTML
                    element.innerHTML = value;
                } else {
                    element.textContent = value;
                }
            }
        });
        
        // Update HTML lang attribute
        document.documentElement.lang = lang;
    }
    
    function getNestedValue(obj, path) {
        return path.split('.').reduce((current, key) => {
            return current && current[key] !== undefined ? current[key] : null;
        }, obj);
    }
}

/**
 * Navigation functionality
 */
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    navToggle?.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle?.classList.remove('active');
            navMenu?.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Navbar scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // Active link highlighting
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                navLink?.classList.add('active');
            }
        });
    });
}

/**
 * Scroll-triggered animations
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        '.highlight-card, .timeline-item, .cert-card, .about-content > div, .section-header'
    );

    // Add animation class to elements
    animatedElements.forEach(el => {
        el.classList.add('animate-on-scroll');
    });

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Stagger animations
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, index * 100);
                }
            });
        },
        {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        }
    );

    animatedElements.forEach(el => observer.observe(el));
}

/**
 * Smooth scroll for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Typing effect for code window
 */
function initTypingEffect() {
    const codeContent = document.querySelector('.code-content code');
    if (!codeContent) return;

    const originalHTML = codeContent.innerHTML;
    const text = codeContent.textContent;
    
    // Only run animation on first view
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    typeCode(codeContent, originalHTML);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.5 }
    );

    observer.observe(codeContent);
}

function typeCode(element, html) {
    element.innerHTML = '';
    element.style.opacity = '1';
    
    let i = 0;
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = html;
    const text = tempDiv.textContent;
    
    // For simplicity, just fade in the code
    element.style.transition = 'opacity 1s ease';
    element.style.opacity = '0';
    
    setTimeout(() => {
        element.innerHTML = html;
        element.style.opacity = '1';
    }, 300);
}

/**
 * Add parallax effect to hero section
 */
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero-bg');
    if (hero) {
        const scrolled = window.pageYOffset;
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

/**
 * Stats counter animation
 */
function initStatsCounter() {
    const stats = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateValue(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.5 }
    );

    stats.forEach(stat => observer.observe(stat));
}

function animateValue(element) {
    const text = element.textContent;
    const hasPlus = text.includes('+');
    const value = parseInt(text.replace(/\D/g, ''));
    
    if (isNaN(value)) return;
    
    let current = 0;
    const duration = 2000;
    const step = value / (duration / 16);
    
    const timer = setInterval(() => {
        current += step;
        if (current >= value) {
            current = value;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + (hasPlus ? '+' : '');
    }, 16);
}

// Initialize stats counter
document.addEventListener('DOMContentLoaded', initStatsCounter);

/**
 * Skill tags hover effect
 */
document.querySelectorAll('.skill-tag, .timeline-tech span, .cert-skills span').forEach(tag => {
    tag.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });
    
    tag.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

/**
 * Card tilt effect
 */
document.querySelectorAll('.highlight-card, .cert-card').forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

/**
 * Certificate Modal functionality
 */
function initCertificateModal() {
    const modal = document.getElementById('certModal');
    const modalImage = document.getElementById('certModalImage');
    const modalOverlay = modal?.querySelector('.cert-modal-overlay');
    const modalClose = modal?.querySelector('.cert-modal-close');
    const certButtons = document.querySelectorAll('.cert-preview-btn');

    if (!modal || !modalImage) return;

    // Open modal when clicking preview button
    certButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = btn.closest('.cert-card');
            const certPath = card?.dataset.cert;
            
            if (certPath) {
                modalImage.src = certPath;
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Close modal functions
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => {
            modalImage.src = '';
        }, 300);
    }

    modalOverlay?.addEventListener('click', closeModal);
    modalClose?.addEventListener('click', closeModal);

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

/**
 * Preloader (optional - remove if not needed)
 */
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

console.log('Portfolio loaded successfully! 🚀');
