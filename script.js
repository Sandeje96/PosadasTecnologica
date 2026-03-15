/**
 * PosadasTecnologica — script.js
 * Animations, interactions, particles & more
 * 2026
 */

/* ─────────────────────────────────────────────────────
   1. PARTICLE SYSTEM
───────────────────────────────────────────────────── */
(function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    const count = 50;
    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = 1 + Math.random() * 2.5;
        p.style.cssText = `
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            width: ${size}px;
            height: ${size}px;
            animation-delay: ${Math.random() * 20}s;
            animation-duration: ${15 + Math.random() * 15}s;
            opacity: ${0.2 + Math.random() * 0.5};
        `;
        container.appendChild(p);
    }
})();


/* ─────────────────────────────────────────────────────
   2. NAVBAR — STICKY + SCROLL EFFECT
───────────────────────────────────────────────────── */
(function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const onScroll = debounce(() => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, 10);

    window.addEventListener('scroll', onScroll, { passive: true });
})();


/* ─────────────────────────────────────────────────────
   3. MOBILE MENU TOGGLE
───────────────────────────────────────────────────── */
(function initMobileMenu() {
    const toggle = document.getElementById('mobileToggle');
    const menu   = document.getElementById('mobileMenu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
        menu.classList.toggle('open');
        // Animate burger lines
        const spans = toggle.querySelectorAll('span');
        toggle.classList.toggle('active');
        if (toggle.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity   = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
        }
    });

    // Close on link click
    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('open');
            toggle.classList.remove('active');
            toggle.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
        });
    });
})();


/* ─────────────────────────────────────────────────────
   4. SMOOTH SCROLL FOR ANCHOR LINKS
───────────────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        const target = document.querySelector(link.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        const offset = 80; // navbar height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
    });
});


/* ─────────────────────────────────────────────────────
   5. SCROLL REVEAL (Intersection Observer)
───────────────────────────────────────────────────── */
(function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, idx) => {
            if (entry.isIntersecting) {
                // Stagger effect per grid item
                const delay = (entry.target.dataset.delay || 0);
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px'
    });

    // Add stagger delays to grid siblings
    document.querySelectorAll('.services-grid, .envios-grid, .testimonios-grid').forEach(grid => {
        Array.from(grid.querySelectorAll('.reveal')).forEach((el, i) => {
            el.dataset.delay = i * 100;
        });
    });

    items.forEach(item => observer.observe(item));
})();


/* ─────────────────────────────────────────────────────
   6. ANIMATED COUNTER
───────────────────────────────────────────────────── */
function animateCounter(el, target, duration = 1800) {
    let current  = 0;
    const step   = target / (duration / 16);
    const timer  = setInterval(() => {
        current += step;
        if (current >= target) {
            el.textContent = target;
            clearInterval(timer);
        } else {
            el.textContent = Math.floor(current);
        }
    }, 16);
}

(function initCounters() {
    const counterEls = document.querySelectorAll('.counter, .stat-number');
    if (!counterEls.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el     = entry.target;
                const target = parseInt(el.dataset.target, 10);
                if (!isNaN(target)) {
                    animateCounter(el, target);
                }
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counterEls.forEach(el => observer.observe(el));
})();


/* ─────────────────────────────────────────────────────
   7. FLIP CARDS — MOBILE TAP SUPPORT
───────────────────────────────────────────────────── */
(function initFlipCards() {
    const cards = document.querySelectorAll('.service-card-flip');
    if (!cards.length) return;

    // On mobile, click toggles the flipped state
    function isMobile() { return window.innerWidth <= 767; }

    cards.forEach(card => {
        card.addEventListener('click', () => {
            if (isMobile()) {
                // Flip it
                card.classList.toggle('is-flipped');
                // Un-flip others
                cards.forEach(other => {
                    if (other !== card) other.classList.remove('is-flipped');
                });
            }
        });
    });
})();


/* ─────────────────────────────────────────────────────
   8. PARALLAX ON HERO BG GLOW
───────────────────────────────────────────────────── */
(function initParallax() {
    const glow = document.querySelector('.hero-bg-glow');
    if (!glow) return;

    window.addEventListener('scroll', debounce(() => {
        const scrolled = window.scrollY;
        glow.style.transform = `translateY(${scrolled * 0.3}px)`;
    }, 5), { passive: true });
})();


/* ─────────────────────────────────────────────────────
   9. CONTACT FORM SUBMISSION (DEMO)
───────────────────────────────────────────────────── */
(function initContactForm() {
    const form  = document.getElementById('contactoForm');
    const toast = document.getElementById('toast');
    if (!form || !toast) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        const btnText = btn.querySelector('.btn-text');

        // Loading state
        const origText = btnText.textContent;
        btnText.textContent = 'Enviando...';
        btn.disabled = true;
        btn.style.opacity = '0.7';

        // Simulate async send
        setTimeout(() => {
            // Reset button
            btnText.textContent = origText;
            btn.disabled = false;
            btn.style.opacity = '';

            // Show toast
            toast.classList.add('show');
            form.reset();

            setTimeout(() => toast.classList.remove('show'), 4000);
        }, 1400);
    });
})();


/* ─────────────────────────────────────────────────────
   10. CURSOR GLOW EFFECT (DESKTOP ONLY)
───────────────────────────────────────────────────── */
(function initCursorGlow() {
    if (window.innerWidth < 1024) return;

    const glow = document.createElement('div');
    glow.style.cssText = `
        position: fixed;
        pointer-events: none;
        width: 300px;
        height: 300px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(0,180,216,0.06) 0%, transparent 70%);
        transform: translate(-50%, -50%);
        z-index: 0;
        transition: opacity 0.3s ease;
    `;
    document.body.appendChild(glow);

    document.addEventListener('mousemove', (e) => {
        glow.style.left = e.clientX + 'px';
        glow.style.top  = e.clientY + 'px';
    });
})();


/* ─────────────────────────────────────────────────────
   11. NAVBAR ACTIVE LINK HIGHLIGHT ON SCROLL
───────────────────────────────────────────────────── */
(function initActiveLinks() {
    const sections  = document.querySelectorAll('section[id]');
    const navLinks  = document.querySelectorAll('.nav-link');
    if (!sections.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.style.color = link.getAttribute('href') === `#${id}`
                        ? 'var(--primary-400)'
                        : '';
                });
            }
        });
    }, { threshold: 0.45 });

    sections.forEach(s => observer.observe(s));
})();


/* ─────────────────────────────────────────────────────
   UTILITY: DEBOUNCE
───────────────────────────────────────────────────── */
function debounce(func, wait) {
    let timeout;
    return function (...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}
