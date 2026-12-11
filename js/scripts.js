/**
 * Fernando Ivan Paredes - Portfolio scripts
 * i18n, theme, navigation, certificate dialog, card tilt, scroll choreography.
 */

document.getElementById('certCount').textContent = document.querySelectorAll('.cert-card').length;
initTheme();
initLanguage();
initNavigation();
initCertificateModal();
initTilt();
initSectionMorph();
initMotion();

/** Selva (dark) / Clara (light) theme; initial value is set inline in <head>. */
function initTheme() {
    document.getElementById('themeToggle').addEventListener('click', () => {
        const next = document.documentElement.dataset.theme === 'clara' ? 'selva' : 'clara';
        document.documentElement.dataset.theme = next;
        localStorage.setItem('portfolio-theme', next);
        Particles.refreshColors();
    });
}

/**
 * Language priority: ?lang= in the URL (shareable, crawlable) > saved choice > browser language.
 * ponytail: Spanish lives at /?lang=es and is rendered by JS, which Google handles; a static /es/ page
 * would serve crawlers that don't run JS (most AI/social bots) if that ever matters.
 */
function initLanguage() {
    const btn = document.getElementById('langSwitcher');
    const param = new URLSearchParams(location.search).get('lang');
    let lang = translations[param] ? param
        : localStorage.getItem('portfolio-lang') || (navigator.language.startsWith('es') ? 'es' : 'en');
    apply(lang);
    btn.addEventListener('click', () => {
        lang = lang === 'en' ? 'es' : 'en';
        localStorage.setItem('portfolio-lang', lang);
        history.replaceState(null, '', lang === 'es' ? '?lang=es' + location.hash : location.pathname + location.hash);
        apply(lang);
        window.ScrollTrigger?.refresh();
    });

    function apply(lang) {
        const dict = translations[lang];
        const get = key => key.split('.').reduce((o, k) => o?.[k], dict);
        // Translations are our own trusted strings (may contain links / <strong>)
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const v = get(el.dataset.i18n);
            if (typeof v === 'string') el.innerHTML = v;
        });
        document.querySelectorAll('[data-i18n-aria]').forEach(el => {
            const v = get(el.dataset.i18nAria);
            if (v) el.setAttribute('aria-label', v);
        });
        const fmt = new Intl.DateTimeFormat(lang, { month: 'short', year: 'numeric', timeZone: 'UTC' });
        document.querySelectorAll('time[datetime]').forEach(t => {
            t.textContent = fmt.format(new Date(t.dateTime + '-15T00:00:00Z'));
        });
        document.documentElement.lang = lang;
        btn.textContent = lang.toUpperCase();
        // Keep head metadata in step with the visible language
        document.title = dict.meta.title;
        document.querySelector('meta[name="description"]').content = dict.meta.description;
        document.querySelector('meta[property="og:locale"]').content = lang === 'es' ? 'es_AR' : 'en_US';
        document.querySelector('link[rel="canonical"]').href = document.querySelector(`link[hreflang="${lang}"]`).href;
    }
}

function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const toggle = document.querySelector('.nav-toggle');
    const menu = document.querySelector('.nav-menu');

    const setOpen = open => {
        toggle.classList.toggle('active', open);
        menu.classList.toggle('active', open);
        toggle.setAttribute('aria-expanded', open);
    };
    toggle.addEventListener('click', () => setOpen(!menu.classList.contains('active')));
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));

    // Smooth in-page links in JS: CSS `scroll-behavior: smooth` breaks ScrollTrigger.refresh(),
    // which jumps the scroll position to measure (hero vanished / rail stuck after a language switch).
    document.addEventListener('click', e => {
        const a = e.target.closest('a[href^="#"]');
        const target = a && document.querySelector(a.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        history.replaceState(null, '', a.hash);
    });

    const onScroll = () => navbar.classList.toggle('scrolled', scrollY > 40);
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

/** Native <dialog>: Escape and focus handling come for free. */
function initCertificateModal() {
    const modal = document.getElementById('certModal');
    const img = document.getElementById('certModalImage');
    document.querySelectorAll('.cert-view').forEach(btn => btn.addEventListener('click', () => {
        const card = btn.closest('.cert-card');
        img.src = card.dataset.cert;
        img.alt = card.querySelector('h3').textContent;
        modal.showModal();
    }));
    modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
}

function initTilt() {
    if (matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) return;
    document.querySelectorAll('.tilt').forEach(card => {
        card.addEventListener('mousemove', e => {
            const r = card.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            card.style.transform = `perspective(900px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateY(-4px)`;
        });
        card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
}

/** Morph the particle field and highlight the nav link for the section crossing mid-screen. */
function initSectionMorph() {
    const links = document.querySelectorAll('.nav-link');
    const io = new IntersectionObserver(entries => entries.forEach(e => {
        if (!e.isIntersecting) return;
        Particles.morph(e.target.dataset.shape);
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-50% 0px -50% 0px' });
    document.querySelectorAll('[data-shape]').forEach(s => io.observe(s));
}

/** GSAP choreography. Without GSAP (CDN down) the page is fully static and readable. */
function initMotion() {
    if (!window.gsap || !window.ScrollTrigger) {
        document.documentElement.classList.add('no-gsap');
        return;
    }
    document.documentElement.classList.add('has-gsap');
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Hero: content zooms toward the viewer and fades while particles burst outward
        gsap.to('.hero-content', {
            scale: 1.25, opacity: 0, y: -60, ease: 'none',
            scrollTrigger: {
                trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true,
                onUpdate: self => Particles.setSpread(self.progress)
            }
        });

        gsap.utils.toArray('.reveal').forEach(el => gsap.from(el, {
            y: 50, opacity: 0, duration: 0.9, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%' }
        }));

        gsap.fromTo('.timeline-progress', { scaleY: 0 }, {
            scaleY: 1, ease: 'none',
            scrollTrigger: { trigger: '.timeline', start: 'top 60%', end: 'bottom 60%', scrub: true }
        });
    });

    // Work: pinned horizontal rail on desktop. Page scroll is the single source of truth:
    // vertical wheel, horizontal wheel/trackpad swipes and mouse drags all move the page,
    // and the pinned rail follows 1:1 (rail end = +dist, rail x = -dist).
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const track = document.querySelector('.work-track');
        const dist = () => track.scrollWidth - innerWidth;
        gsap.to(track, {
            x: () => -dist(), ease: 'none',
            scrollTrigger: {
                trigger: '#work', pin: true, scrub: 0.5,
                end: () => '+=' + dist(), invalidateOnRefresh: true
            }
        });

        const ac = new AbortController(), signal = ac.signal;
        track.addEventListener('wheel', e => {
            if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // vertical wheel scrolls natively
            e.preventDefault();
            scrollBy(0, e.deltaX);
        }, { passive: false, signal });

        let lastX = null, moved = 0;
        track.addEventListener('pointerdown', e => {
            if (e.pointerType !== 'mouse' || e.button !== 0) return; // touch/pen scroll natively
            lastX = e.clientX; moved = 0;
        }, { signal });
        addEventListener('pointermove', e => {
            if (lastX === null) return;
            const dx = e.clientX - lastX;
            lastX = e.clientX;
            moved += Math.abs(dx);
            if (moved > 4) track.classList.add('dragging');
            scrollBy(0, -dx);
        }, { signal });
        addEventListener('pointerup', () => {
            lastX = null;
            track.classList.remove('dragging');
            setTimeout(() => { moved = 0; }); // after the click event this pointerup produces
        }, { signal });
        // A drag that ends on a link must not open it
        track.addEventListener('click', e => { if (moved > 4) e.preventDefault(); }, { capture: true, signal });
        track.addEventListener('dragstart', e => e.preventDefault(), { signal });
        return () => ac.abort();
    });

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
