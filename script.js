// Countdown Timer
function initCountdown() {
    // Check if launch date is already stored, if not create one
    let launchDate = localStorage.getItem('neuronspring_launch_date');
    
    if (!launchDate) {
        // Set the launch date - 30 days from now (only on first visit)
        const newLaunchDate = new Date();
        newLaunchDate.setDate(newLaunchDate.getDate() + 30);
        launchDate = newLaunchDate.getTime();
        localStorage.setItem('neuronspring_launch_date', launchDate);
    } else {
        launchDate = parseInt(launchDate);
    }
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = launchDate - now;
        
        if (distance < 0) {
            document.getElementById('countdown').innerHTML = '<div class="time-unit live-indicator"><span class="time-value">🚀 LIVE</span><span class="time-label">Available Now</span></div>';
            // Add celebration effect
            document.body.classList.add('launch-celebration');
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Add animation class when numbers change
        const timeElements = ['days', 'hours', 'minutes', 'seconds'];
        const values = [days, hours, minutes, seconds];
        
        timeElements.forEach((id, index) => {
            const element = document.getElementById(id);
            const newValue = String(values[index]).padStart(2, '0');
            
            if (element.textContent !== newValue) {
                element.classList.add('number-flip');
                setTimeout(() => {
                    element.textContent = newValue;
                    element.classList.remove('number-flip');
                }, 150);
            }
        });
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Email Form Handling
function initEmailForm() {
    const form = document.getElementById('emailForm');
    const emailInput = document.getElementById('emailInput');
    const submitBtn = form.querySelector('.submit-btn');
    const formMessage = document.getElementById('formMessage');
    
    // Enhanced email validation with better UX
    emailInput.addEventListener('input', function() {
        const email = this.value.trim();
        if (email && !isValidEmail(email)) {
            this.style.borderColor = 'rgba(255, 107, 107, 0.5)';
        } else if (email && isValidEmail(email)) {
            this.style.borderColor = 'rgba(78, 205, 196, 0.5)';
        } else {
            this.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        }
    });
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        if (!email || !isValidEmail(email)) {
            showMessage('Please enter a valid email address.', 'error');
            emailInput.focus();
            // Add shake animation
            emailInput.style.animation = 'shake 0.5s ease-in-out';
            setTimeout(() => emailInput.style.animation = '', 500);
            return;
        }
        
        // Check if email already exists in localStorage
        const subscribedEmails = JSON.parse(localStorage.getItem('neuronspring_subscribers') || '[]');
        if (subscribedEmails.includes(email)) {
            showMessage('You\'re already subscribed! We\'ll notify you when we launch.', 'success');
            return;
        }
        
        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        try {
            // Simulate API call
            await simulateApiCall(email);
            
            // Store email locally
            subscribedEmails.push(email);
            localStorage.setItem('neuronspring_subscribers', JSON.stringify(subscribedEmails));
            
            showMessage('🎉 Perfect! You\'re now on our VIP launch list. Get ready for something amazing!', 'success');
            emailInput.value = '';
            emailInput.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            
            // Add celebration effect
            createCelebrationParticles();
            
        } catch (error) {
            showMessage('Oops! Something went wrong. Please try again in a moment.', 'error');
        } finally {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    });
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function showMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        
        // Auto-hide success messages after 10 seconds
        if (type === 'success') {
            setTimeout(() => {
                formMessage.className = 'form-message';
            }, 10000);
        } else {
            setTimeout(() => {
                formMessage.className = 'form-message';
            }, 5000);
        }
    }
    
    async function simulateApiCall(email) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate 95% success rate
                if (Math.random() > 0.05) {
                    console.log('Email registered:', email);
                    resolve();
                } else {
                    reject(new Error('Network error'));
                }
            }, 1500);
        });
    }
    
    function createCelebrationParticles() {
        const colors = ['#00d4ff', '#4ecdc4', '#96ceb4', '#45b7d1'];
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.style.cssText = `
                    position: fixed;
                    width: 8px;
                    height: 8px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 1000;
                    left: ${Math.random() * window.innerWidth}px;
                    top: ${window.innerHeight}px;
                    animation: celebrationFloat 3s ease-out forwards;
                `;
                document.body.appendChild(particle);
                setTimeout(() => particle.remove(), 3000);
            }, i * 100);
        }
    }
}

// Add CSS for new animations
function addEnhancedAnimations() {
    if (!document.querySelector('#enhanced-animations')) {
        const style = document.createElement('style');
        style.id = 'enhanced-animations';
        style.textContent = `
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-5px); }
                75% { transform: translateX(5px); }
            }
            
            @keyframes celebrationFloat {
                0% {
                    transform: translateY(0) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100vh) rotate(720deg);
                    opacity: 0;
                }
            }
            
            .email-input {
                transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
            }
        `;
        document.head.appendChild(style);
    }
}

// Enhanced Parallax Effect
function initParallax() {
    const background = document.querySelector('.background');
    const neuralNetwork = document.querySelector('.neural-network');
    const nodes = document.querySelector('.nodes');
    const connections = document.querySelector('.connections');
    const particles = document.querySelector('.particles');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.3;
        const rateNodes = scrolled * -0.1;
        const rateConnections = scrolled * -0.2;
        const rateParticles = scrolled * -0.15;
        
        // Create smooth parallax movement
        background.style.transform = `translateY(${rate}px)`;
        
        if (neuralNetwork) {
            neuralNetwork.style.transform = `translateY(${rate * 0.5}px)`;
        }
        
        if (nodes) {
            nodes.style.transform = `translate(${rateNodes}px, ${rateNodes * 0.8}px)`;
        }
        
        if (connections) {
            connections.style.transform = `translate(${rateConnections}px, ${rateConnections * 0.6}px) rotate(${scrolled * 0.1}deg)`;
        }
        
        if (particles) {
            particles.style.transform = `translate(${rateParticles}px, ${rateParticles * 0.7}px)`;
        }
    });
}

// Intersection Observer for Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, observerOptions);
    
    // Observe animated elements
    const animatedElements = document.querySelectorAll('.feature-card, .time-unit');
    animatedElements.forEach(el => {
        el.style.animationPlayState = 'paused';
        observer.observe(el);
    });
}

// Dynamic Particle System
function initParticleSystem() {
    const particlesContainer = document.querySelector('.particles');
    
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'dynamic-particle';
        
        const size = Math.random() * 4 + 1;
        const x = Math.random() * window.innerWidth;
        const duration = Math.random() * 20 + 10;
        const opacity = Math.random() * 0.5 + 0.1;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(0, 212, 255, ${opacity});
            border-radius: 50%;
            left: ${x}px;
            bottom: -10px;
            pointer-events: none;
            animation: floatUp ${duration}s linear forwards;
        `;
        
        particlesContainer.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, duration * 1000);
    }
    
    // Create particles periodically
    setInterval(createParticle, 3000);
    
    // Add CSS for float animation
    if (!document.querySelector('#particle-styles')) {
        const style = document.createElement('style');
        style.id = 'particle-styles';
        style.textContent = `
            @keyframes floatUp {
                to {
                    transform: translateY(-100vh) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Typing Effect for Hero Title
function initTypingEffect() {
    const titleLines = document.querySelectorAll('.title-line');
    
    titleLines.forEach((line, index) => {
        const text = line.textContent;
        line.textContent = '';
        
        setTimeout(() => {
            let charIndex = 0;
            const typeInterval = setInterval(() => {
                line.textContent += text[charIndex];
                charIndex++;
                
                if (charIndex >= text.length) {
                    clearInterval(typeInterval);
                }
            }, 50);
        }, index * 800 + 200);
    });
}

// Mouse Movement Effect
function initMouseEffect() {
    const neuronCore = document.querySelector('.neuron-core');
    
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        
        neuronCore.style.transform = `translate(${x}px, ${y}px)`;
    });
}

// Feature Cards Hover Effect
function initFeatureCards() {
    const cards = document.querySelectorAll('.feature-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            cards.forEach(otherCard => {
                if (otherCard !== card) {
                    otherCard.style.opacity = '0.7';
                    otherCard.style.transform = 'scale(0.95)';
                }
            });
        });
        
        card.addEventListener('mouseleave', () => {
            cards.forEach(otherCard => {
                otherCard.style.opacity = '1';
                otherCard.style.transform = 'scale(1)';
            });
        });
    });
}

// Performance Optimization
function initPerformanceOptimizations() {
    // Reduce animations on low-end devices
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
        document.body.classList.add('reduced-motion');
    }
    
    // Preload critical resources
    const preloadLinks = [
        'https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Roboto:wght@300;400;500&display=swap'
    ];
    
    preloadLinks.forEach(href => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'style';
        link.href = href;
        document.head.appendChild(link);
    });
}

// Theme Detection
function initThemeDetection() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    
    if (!prefersDark.matches) {
        // Adjust colors for light theme preference
        document.documentElement.style.setProperty('--bg-opacity', '0.9');
    }
    
    prefersDark.addEventListener('change', (e) => {
        if (e.matches) {
            document.documentElement.style.setProperty('--bg-opacity', '1');
        } else {
            document.documentElement.style.setProperty('--bg-opacity', '0.9');
        }
    });
}

// Error Handling
function initErrorHandling() {
    window.addEventListener('error', (e) => {
        console.error('Application error:', e.error);
        // Could send to error reporting service in production
    });
    
    window.addEventListener('unhandledrejection', (e) => {
        console.error('Unhandled promise rejection:', e.reason);
        e.preventDefault();
    });
}

// Accessibility Improvements
function initAccessibility() {
    // Add skip link for keyboard navigation
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: #000;
        color: #fff;
        padding: 8px;
        text-decoration: none;
        border-radius: 4px;
        z-index: 1000;
        transition: top 0.3s;
    `;
    
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '6px';
    });
    
    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Add main content id
    document.querySelector('.main-content').id = 'main-content';
    
    // Improve form accessibility
    const emailInput = document.getElementById('emailInput');
    emailInput.setAttribute('aria-label', 'Email address for notifications');
    emailInput.setAttribute('aria-describedby', 'formMessage');
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Core functionality
    initCountdown();
    initEmailForm();
    initParallax();
    initScrollAnimations();
    initParticleSystem();
    initMouseEffect();
    initFeatureCards();
    
    // Enhanced features
    addEnhancedAnimations();
    initPerformanceOptimizations();
    initThemeDetection();
    initErrorHandling();
    initAccessibility();
    
    // Add loading complete class
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
    
    // Add welcome effect for returning visitors
    const lastVisit = localStorage.getItem('neuronspring_last_visit');
    const now = Date.now();
    
    if (lastVisit && (now - parseInt(lastVisit)) < 24 * 60 * 60 * 1000) {
        // Returning visitor within 24 hours
        document.body.classList.add('returning-visitor');
    }
    
    localStorage.setItem('neuronspring_last_visit', now.toString());
});

// Service Worker Registration (for future PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
