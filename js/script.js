/* ==================== TYPING EFFECT ==================== */
const typingText = document.getElementById('typing-text');
const phrases = [
    "Junior Backend Developer · Node.js & MERN"
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 80;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];
    
    if (!isDeleting) {
        typingText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        
        if (charIndex === currentPhrase.length) {
            // Stop after finishing - do not loop or delete
            typingText.classList.add('finished');
            return;
        }
    }
    
    setTimeout(typeEffect, typingSpeed);
}

/* ==================== SNOW EFFECT ==================== */
function createSnowflake() {
    const snowContainer = document.getElementById('snow-container');
    const flake = document.createElement('div');
    flake.classList.add('snowflake');
    
    // Very small cloud-like flakes (2px - 5px)
    const size = Math.random() * 3 + 2;
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    
    // Random horizontal position
    flake.style.left = `${Math.random() * 100}%`;
    
    // Random fall duration (8s - 16s)
    const duration = Math.random() * 8 + 8;
    flake.style.animationDuration = `${duration}s`;
    
    // Slight horizontal drift variation
    const drift = (Math.random() - 0.5) * 40;
    flake.style.setProperty('--drift', `${drift}px`);
    
    // Opacity variation for softness
    flake.style.opacity = Math.random() * 0.5 + 0.4;
    
    snowContainer.appendChild(flake);
    
    // Remove after animation ends
    setTimeout(() => {
        flake.remove();
    }, duration * 1000);
}

function startSnow() {
    // Create initial flakes
    for (let i = 0; i < 40; i++) {
        setTimeout(() => createSnowflake(), Math.random() * 2000);
    }
    
    // Continuously create new flakes
    setInterval(() => {
        createSnowflake();
    }, 280);
}

/* ==================== MOBILE MENU ==================== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

/* ==================== SMOOTH SCROLL ACTIVE LINK ==================== */
const sections = document.querySelectorAll('section[id]');

function highlightNav() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
        
        if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
            navLink.classList.add('active');
        }
    });
}

window.addEventListener('scroll', highlightNav);

/* ==================== NAVBAR BACKGROUND ON SCROLL ==================== */
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 15, 0.95)';
        navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 10, 15, 0.85)';
        navbar.style.boxShadow = 'none';
    }
});

/* ==================== FORM HANDLING ==================== */
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', function(e) {
    // If using Formspree, it will handle submission.
    // This just shows a temporary success feedback before redirect/response.
    const btn = this.querySelector('.btn-send');
    const originalText = btn.innerHTML;
    
    // Optional: prevent default only if you want custom handling
    // For Formspree keep the normal submit.
    
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;
    
    // Formspree will take over. If you want client-side only feedback:
    // You can leave it as is. After successful Formspree response it redirects or shows thank you.
    
    // Reset after a delay in case of network issues (Formspree handles real success)
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
    }, 4000);
});

/* ==================== INIT ==================== */
document.addEventListener('DOMContentLoaded', () => {
    // Start typing after a short delay
    setTimeout(typeEffect, 600);
    
    // Start snow after 1 second
    setTimeout(startSnow, 1000);
});