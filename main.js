/* ==========================
   NAVBAR — scroll shadow
========================== */
window.addEventListener('scroll', () => {
    document.getElementById('site-nav')
        .classList.toggle('scrolled', window.scrollY > 10);
});

/* ==========================
   NAVBAR — fechar no mobile ao clicar
========================== */
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        const navbarCollapse = document.getElementById('navbarContent');
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) bsCollapse.hide();
    });
});

/* ==========================
   HERO — float na imagem
========================== */
const heroImg = document.querySelector('.col-lg-7 .img-fluid');
if (heroImg) heroImg.classList.add('hero-float');

/* ==========================
   REVEAL — fade-up genérico
========================== */
(function initReveal() {
    // Elementos do hero que já animam por CSS não precisam de JS
    // Aplicamos reveal nos elementos das seções abaixo

    const revealTargets = [
        // Cabeçalho da timeline
        { selector: '.section-header .timeline-subtitle',   delay: 0   },
        { selector: '.section-header .timeline-title',      delay: 100 },
        { selector: '.section-header .title-divider',       delay: 180 },
        { selector: '.section-header .timeline-description',delay: 260 },

        // Final section
        { selector: '.final-subtitle',  delay: 0   },
        { selector: '.final-title',     delay: 120 },
        { selector: '.final-divider',   delay: 220 },
        { selector: '.final-text',      delay: 320 },
        { selector: '.final-media',     delay: 80  },
    ];

    revealTargets.forEach(({ selector, delay }) => {
        document.querySelectorAll(selector).forEach(el => {
            el.classList.add('reveal');
            el.style.transitionDelay = delay + 'ms';
        });
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                entry.target.classList.remove('visible');
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

/* ==========================
   TIMELINE — cards entram da lateral
========================== */
(function initTimelineReveal() {
    const items = document.querySelectorAll('.memory-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                entry.target.classList.remove('visible');
            }
        });
    }, { threshold: 0.15 });

    items.forEach(item => observer.observe(item));
})();

/* ==========================
   COUNTER
========================== */
(function startCounter() {
    const startDate = new Date('2023-07-28T03:00:00Z');
    const counters = document.querySelectorAll('.counter-number');

    function update() {
        const now  = new Date();
        const diff = Math.floor((now - startDate) / 1000);

        const days    = Math.floor(diff / 86400);
        const hours   = Math.floor((diff % 86400) / 3600);
        const minutes = Math.floor((diff % 3600) / 60);
        const seconds = diff % 60;

        if (counters[0]) counters[0].textContent = days;
        if (counters[1]) counters[1].textContent = String(hours).padStart(2, '0');
        if (counters[2]) counters[2].textContent = String(minutes).padStart(2, '0');
        if (counters[3]) counters[3].textContent = String(seconds).padStart(2, '0');
    }

    update();
    setInterval(update, 1000);
})();

/* ==========================
   VÍDEO — mute/unmute
========================== */
(function initVideoMute() {
    const wrapper = document.querySelector('.final-media');
    const video   = wrapper?.querySelector('.final-video');
    if (!wrapper || !video) return;

    wrapper.style.position = 'relative';
    wrapper.style.cursor   = 'pointer';

    const overlay = document.createElement('div');
    overlay.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
             fill="white" width="48" height="48">
          <path class="icon-sound" d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
        </svg>`;
    overlay.style.cssText = `
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(0,0,0,.1);
        border-radius: inherit;
        opacity: 0;
        transition: opacity .25s ease;
        pointer-events: none;
    `;
    wrapper.appendChild(overlay);

    const ICON_ON  = `<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>`;
    const ICON_OFF = `<path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>`;

    let hideTimer;

    function showFeedback() {
        clearTimeout(hideTimer);
        overlay.style.opacity = '1';
        hideTimer = setTimeout(() => { overlay.style.opacity = '0'; }, 800);
    }

    function updateIcon() {
        overlay.querySelector('svg').innerHTML = video.muted ? ICON_OFF : ICON_ON;
    }

    wrapper.addEventListener('click', () => {
        video.muted = !video.muted;
        updateIcon();
        showFeedback();
    });

    const hint = document.createElement('span');
    hint.setAttribute('data-bs-toggle', 'tooltip');
    hint.setAttribute('data-bs-placement', 'top');
    hint.setAttribute('title', 'Clique para ativar o som');
    hint.style.cssText = `
        position: absolute;
        bottom: 0px;
        right: 0px;
        background: rgba(0,0,0,.78);
        color: #fff;
        font-size: .72rem;
        font-weight: 500;
        letter-spacing: .04em;
        padding: 4px 10px;
        border-radius: 20px;
        pointer-events: none;
        font-family: inherit;
        border: 1px solid rgba(255,255,255,.35);
        box-shadow: 0 2px 8px rgba(0,0,0,.4);
        text-shadow: 0 1px 2px rgba(0,0,0,.6);
        z-index: 2;
        transform: translate(-30%, -100%);
    `;
    hint.textContent = 'clique para ouvir';
    wrapper.appendChild(hint);

    wrapper.addEventListener('click', () => {
        hint.style.display = 'none';
    }, { once: true });

    if (window.bootstrap?.Tooltip) {
        new bootstrap.Tooltip(hint);
    }
})();