// ============================================
// ADVANCED PORTFOLIO INTERACTIONS & ANIMATIONS
// ============================================

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initCustomCursor();
    initTypingEffect();
    initThemeToggle();
    initScrollProgress();
    initProgressBars();
    initFloatingCards();
    initProjectCards();
    initContactForm();
    initTerminal();
    initNavigation();
    initScrollAnimations();
});

// ============================================
// PARTICLE BACKGROUND
// ============================================
function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId = null;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function Particle(x, y) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 1;
        this.vy = (Math.random() - 0.5) * 1;
        this.radius = Math.random() * 1.5 + 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
    }

    function createParticles() {
        particles = [];
        const particleCount = Math.min(50, Math.floor(window.innerWidth / 30));
        for (let i = 0; i < particleCount; i++) {
            particles.push(
                new Particle(
                    Math.random() * canvas.width,
                    Math.random() * canvas.height
                )
            );
        }
    }

    function updateParticles() {
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;
        });
    }

    function drawParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach((p, i) => {
            ctx.fillStyle = `rgba(0, 212, 255, ${p.opacity})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();

            // Draw lines between nearby particles
            particles.slice(i + 1).forEach(p2 => {
                const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
                if (dist < 150) {
                    ctx.strokeStyle = `rgba(168, 85, 247, ${0.1 * (1 - dist / 150)})`;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            });
        });
    }

    function animate() {
        updateParticles();
        drawParticles();
        animationId = requestAnimationFrame(animate);
    }

    resizeCanvas();
    createParticles();
    animate();

    window.addEventListener('resize', () => {
        resizeCanvas();
        createParticles();
    });
}

// ============================================
// CUSTOM CURSOR
// ============================================
function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const follower = document.querySelector('.custom-cursor-follower');
    if (!cursor || !follower) return;

    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        cursor.style.left = (mouseX - 10) + 'px';
        cursor.style.top = (mouseY - 10) + 'px';
    });

    function animateFollower() {
        followerX += (mouseX - followerX) * 0.2;
        followerY += (mouseY - followerY) * 0.2;

        follower.style.left = (followerX - 3) + 'px';
        follower.style.top = (followerY - 3) + 'px';

        requestAnimationFrame(animateFollower);
    }

    animateFollower();

    // Hide cursor on certain elements
    document.addEventListener('mouseover', (e) => {
        if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A' || 
            e.target.closest('button') || e.target.closest('a')) {
            cursor.style.borderColor = 'rgba(255, 0, 110, 0.8)';
            follower.style.backgroundColor = 'rgba(255, 0, 110, 0.6)';
            cursor.style.transform = 'scale(1.5)';
        } else {
            cursor.style.borderColor = 'rgba(0, 212, 255, 0.8)';
            follower.style.backgroundColor = 'rgba(0, 212, 255, 0.6)';
            cursor.style.transform = 'scale(1)';
        }
    });
}

// ============================================
// TYPING EFFECT
// ============================================
function initTypingEffect() {
    const typingText = document.getElementById('typingText');
    if (!typingText) return;

    const roles = [
        'Full Stack Developer',
        'Creative Problem Solver',
        'AI & ML Enthusiast',
        'Code Architect'
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentRole = roles[roleIndex];
        
        if (!isDeleting) {
            typingText.textContent += currentRole.charAt(charIndex);
            charIndex++;

            if (charIndex === currentRole.length) {
                isDeleting = true;
                setTimeout(typeEffect, 2000);
                return;
            }
        } else {
            typingText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;

            if (charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                setTimeout(typeEffect, 500);
                return;
            }
        }

        setTimeout(typeEffect, isDeleting ? 50 : 100);
    }

    typeEffect();
}

// ============================================
// THEME TOGGLE
// ============================================
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle') || document.getElementById('theme-toggle');
    if (!themeToggle) return;

    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeButton();

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeButton();
    });

    function updateThemeButton() {
        themeToggle.innerHTML = '<i class="fa-solid fa-circle-half-stroke" aria-hidden="true"></i>';
    }
}

// ============================================
// SCROLL PROGRESS INDICATOR
// ============================================
function initScrollProgress() {
    const scrollProgress = document.querySelector('.scroll-progress');
    if (!scrollProgress) return;

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (scrollTop / docHeight) * 100;
        scrollProgress.style.width = scrolled + '%';
    });
}

// ============================================
// PROGRESS BARS ANIMATION
// ============================================
function initProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    if (progressBars.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const value = entry.target.dataset.value;
                entry.target.style.width = value + '%';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    progressBars.forEach(bar => {
        observer.observe(bar);
    });
}

// ============================================
// FLOATING CARDS PARALLAX
// ============================================
function initFloatingCards() {
    const floatingCards = document.querySelectorAll('.floating-card');
    if (floatingCards.length === 0) return;

    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;

        floatingCards.forEach((card, index) => {
            const speed = (index + 1) * 10;
            const x = (mouseX - 0.5) * speed;
            const y = (mouseY - 0.5) * speed;
            card.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
}

// ============================================
// PROJECT CARDS INTERACTIONS
// ============================================
function initProjectCards() {
    document.querySelectorAll('.project-card').forEach((card, index) => {
        // Stagger animation
        card.style.animation = `slideInLeft 0.6s ease-out ${0.1 * index}s both`;
    });
}

// ============================================
// MODAL FUNCTIONALITY
// ============================================
function openModal(element) {
    const card = element.closest('.project-card');
    const title = card.querySelector('.project-title').textContent;
    const description = card.querySelector('.project-description').textContent;
    const tags = Array.from(card.querySelectorAll('.tag')).map(t => t.textContent);
    const imagePlaceholder = card.querySelector('.image-placeholder');
    const style = window.getComputedStyle(imagePlaceholder);

    const modal = document.getElementById('projectModal');
    modal.querySelector('.modal-title').textContent = title;
    modal.querySelector('.modal-description').textContent = description;
    // If the project card contains an <img>, use that in the modal, otherwise copy the
    // background style (for gradient placeholders).
    const cardImg = card.querySelector('.image-placeholder img');
    const modalImagePlaceholder = modal.querySelector('.modal-image .image-placeholder');
    const modalImgEl = modalImagePlaceholder.querySelector('img');

    if (cardImg && modalImgEl) {
        modalImgEl.src = cardImg.src;
        modalImgEl.alt = cardImg.alt || title;
        modalImgEl.style.display = '';
        modalImagePlaceholder.style.background = '';
    } else {
        // no image element on the card: copy background (gradient) and hide modal img
        modalImagePlaceholder.style.background = style.background;
        if (modalImgEl) modalImgEl.style.display = 'none';
    }
    
    const tagsContainer = modal.querySelector('.modal-tags');
    tagsContainer.innerHTML = tags.map(tag => `<span class="tag">${tag}</span>`).join('');

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Close on click outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
}

function closeModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// ============================================
// CONTACT FORM
// ============================================
const EMAILJS_SERVICE_ID = 'service_4pvvvw8';
const EMAILJS_TEMPLATE_ID = 'template_y6bbylt';
const EMAILJS_PUBLIC_KEY = 'oiy7RzXUjQTayvrM8';
const CONTACT_RECEIVER_EMAIL = 'aayush.neupane023@apexcollege.edu.np';

// Initialize EmailJS with the public key (override EMAILJS_PUBLIC_KEY if you have your own)
emailjs.init(EMAILJS_PUBLIC_KEY);

function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    if (!EMAILJS_TEMPLATE_ID || EMAILJS_TEMPLATE_ID === 'YOUR_TEMPLATE_ID') {
        console.warn('EmailJS template ID is not configured. Set EMAILJS_TEMPLATE_ID in scripts.js.');
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        const receiverEmail = form.to_email?.value || CONTACT_RECEIVER_EMAIL;
        const senderEmail = form.reply_to.value;

        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        try {
            await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
                email: receiverEmail,
                to_email: receiverEmail,
                from_name: form.from_name.value,
                reply_to: senderEmail,
                subject: form.subject.value,
                message: form.message.value,
            });

            submitBtn.textContent = 'Message Sent!';

            setTimeout(() => {
                form.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 2000);

        } catch (error) {
            console.error('EmailJS Error:', error);
            
            submitBtn.textContent = 'Error: Try Again';
            submitBtn.style.backgroundColor = '#ff4444';
            
            // Show error alert to user
            alert(`Failed to send message: ${error.text || error.message || 'Unknown error'}`);

            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.backgroundColor = '';
                submitBtn.disabled = false;
            }, 3000);
        }
    });
}

// ============================================
// TERMINAL EASTER EGG
// ============================================
function initTerminal() {
    const terminalInput = document.getElementById('terminalInput');
    const terminalContent = document.getElementById('terminalContent');

    if (!terminalInput) return;

    const commands = {
        help: `
Available commands:
  help          - Show this help menu
  about         - About Aayush
  skill         - List of skills
  project       - List of projects
  social        - Social media links
  clear         - Clear terminal
  secret        - Unlock secret message
        `,
        about: `
Name: Aayush Neupane
Role: Full Stack Developer & Creative Problem Solver
Experience: Building innovative digital solutions
Passion: Creating exceptional user experiences
Location: Nepal
        `,
        skills: `
Technical Skills:
  Languages    : JavaScript, Python, PHP, Java, C, HTML5, CSS3
  Frontend     : React,  Tailwind CSS, Bootstrap
  Backend      : Node.js, Django, Flask, Laravel
  Databases    : MongoDB, MySQL, Firebase
  DevOps       : Git, Docker, AWS, Linux
  Tools        : VS Code, Figma
        `,
        project: `
Portfolio Projects:
  1. Portfolio Website      - Personal portfolio with animations
  2. Amazon Clone           - E-commerce platform replica
  3. Image Comparison App  - AI based Price comparsion tool
  4. GharSewa               - Home services booking platform

Type 'project <number>' for details
        `,
        social: `
Connect with me:
  GitHub     : github.com/aayush
  LinkedIn   : linkedin.com/in/aayush-neupane
  Email      : aayush@example.com
        `,
        secret: `
You're officially awesome! Let's be friend 
        `,
        clear: 'clear'
    };

    function executeCommand(input) {
        const command = input.toLowerCase().trim();
        const output = commands[command] || `Command not found: ${input}. Type 'help' for available commands.`;

        if (command === 'clear') {
            terminalContent.innerHTML = '';
            return;
        }

        const line = document.createElement('div');
        line.className = 'terminal-line';
        line.innerHTML = `<span class="terminal-prompt">$</span> <span class="command-text">${input}</span>`;
        terminalContent.appendChild(line);

        const response = document.createElement('div');
        response.className = 'terminal-content';
        response.textContent = output;
        terminalContent.appendChild(response);

        terminalInput.value = '';
        terminalContent.scrollTop = terminalContent.scrollHeight;
    }

    terminalInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const input = terminalInput.value;
            if (input.trim()) {
                executeCommand(input);
            }
        }
    });
}

// ============================================
// NAVIGATION
// ============================================
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // Update active nav link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('.section, #hero');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 60) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.style.color = 'rgba(0, 212, 255, 1)';
                link.style.textShadow = '0 0 20px rgba(0, 212, 255, 0.3)';
            } else {
                link.style.color = '';
                link.style.textShadow = '';
            }
        });
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = `slideInLeft 0.8s ease-out forwards`;
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.about-paragraph, .timeline-content').forEach(el => {
        observer.observe(el);
    });
}

// ============================================
// MAKE MODAL FUNCTIONS GLOBAL
// ============================================
window.openModal = openModal;
window.closeModal = closeModal;

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modal = document.getElementById('projectModal');
        if (modal && modal.classList.contains('active')) {
            closeModal();
        }
    }
});

