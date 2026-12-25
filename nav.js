// Shared navigation injected into every page
function normalizePathname(pathname) {
    const raw = decodeURI(pathname || '');
    let path = raw.replace(/^\/+|\/+$/g, '');
    if (!path) return 'index';

    const segments = path.split('/');
    path = segments[segments.length - 1] || '';
    if (!path || path === 'index' || path === 'index.html') return 'index';
    if (path.endsWith('.html')) path = path.slice(0, -5);
    return path || 'index';
}

function getActivePage() {
    const page = normalizePathname(window.location.pathname);
    const validPages = new Set(['index', 'work', 'mission', 'projects', 'publications', 'education', 'leadership', 'hobbies', 'contact', 'skills']);
    return validPages.has(page) ? page : 'index';
}

function renderNav(activePage) {
    const tabs = [
        { id: 'work', icon: '💼', label: 'Work', href: '/work/' },
        { id: 'projects', icon: '🚀', label: 'Projects', href: '/projects/' },
        { id: 'skills', icon: '🧠', label: 'Skills', href: '/skills/' },
        { id: 'publications', icon: '📄', label: 'Publications', href: '/publications/' },
        { id: 'education', icon: '🎓', label: 'Education', href: '/education/' },
        { id: 'leadership', icon: '🤝', label: 'Leadership', href: '/leadership/' },
        { id: 'mission', icon: '🧭', label: 'Mission', href: '/mission/' },
        { id: 'hobbies', icon: '🎯', label: 'Hobbies', href: '/hobbies/' },
        { id: 'contact', icon: '✉️', label: 'Contact', href: '/contact/' },
    ];

    const tabsHTML = tabs.map(t => `
            <a class="nav-link${activePage === t.id ? ' active' : ''}" href="${t.href}">
                <span>${t.icon}</span> ${t.label}
            </a>`).join('');

    return `
    <nav class="nav-card flex flex-col md:flex-row justify-between items-center px-8 py-4 gap-4">
        <div class="flex items-center space-x-3 w-full md:w-auto">
            <a href="/" class="flex items-center space-x-2" aria-label="Home">
                <span class="text-sm">👤</span>
                <span class="text-sm font-mono text-slate-400 uppercase tracking-[0.2em]">IK</span>
            </a>
        </div>
        <div class="nav-tabs-wrapper w-full md:w-auto">
            <div class="flex overflow-x-auto no-scrollbar justify-start md:justify-end space-x-6 text-sm font-medium pb-2 md:pb-0">${tabsHTML}
            </div>
        </div>
    </nav>`;
}

function injectNav() {
    let root = document.getElementById('nav-root');
    if (!root) {
        root = document.createElement('div');
        root.id = 'nav-root';
        const header = document.querySelector('header');
        if (header) {
            header.prepend(root);
        } else {
            document.body.insertBefore(root, document.body.firstChild);
        }
    }
    root.innerHTML = renderNav(getActivePage());
}

function renderFooter() {
    return `
    <footer class="border-t border-slate-800 py-10 px-8 max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center opacity-70 hover:opacity-100 transition-opacity gap-8">
        <span class="text-xs font-mono text-slate-500 uppercase tracking-widest">© 2026 ITNESH KUMAR</span>
        <div class="flex flex-wrap justify-center gap-8 text-xs font-mono uppercase tracking-widest">
            <a href="https://wa.me/918010112762" target="_blank" class="flex items-center gap-2 hover:text-teal-400 transition-colors group">
                <svg class="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.224-3.661l.303.18c1.5.891 3.229 1.362 5.004 1.363 5.425 0 9.837-4.411 9.84-9.839 0-2.635-1.027-5.112-2.892-6.977s-4.341-2.891-6.976-2.891c-5.424 0-9.835 4.411-9.838 9.839 0 1.884.534 3.719 1.545 5.305l.197.308-1.003 3.666 3.76-.987zm11.367-7.405c-.31-.156-1.834-.905-2.112-1.006-.279-.101-.482-.152-.684.152-.202.304-.785 1.006-.962 1.215-.177.209-.355.236-.665.08-.31-.156-1.309-.482-2.492-1.54-.92-.821-1.541-1.835-1.721-2.144-.18-.309-.019-.476.136-.631.14-.14.31-.362.466-.543.155-.181.207-.309.31-.514.104-.206.052-.387-.026-.543-.078-.156-.684-1.648-.938-2.259-.247-.595-.499-.514-.684-.523-.177-.009-.38-.011-.583-.011s-.532.076-.811.381c-.279.304-1.064 1.041-1.064 2.539 0 1.498 1.089 2.943 1.241 3.146.152.203 2.144 3.274 5.19 4.587.725.311 1.29.497 1.73.637.728.231 1.39.198 1.913.12.583-.087 1.834-.75 2.088-1.474.253-.724.253-1.344.177-1.474-.076-.131-.279-.209-.589-.365z"/>
                </svg>
                <span>WhatsApp</span>
            </a>
            <a href="tel:+918010112762" class="flex items-center gap-2 hover:text-teal-400 transition-colors group">
                <span class="text-lg group-hover:scale-110 transition-transform">📞</span>
                <span>Call</span>
            </a>
            <a href="https://linkedin.com/in/itneshkumar" target="_blank" class="flex items-center gap-2 hover:text-teal-400 transition-colors group">
                <svg class="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
                <span>LinkedIn</span>
            </a>
            <a href="https://github.com/itneshkumar" target="_blank" class="flex items-center gap-2 hover:text-teal-400 transition-colors group">
                <svg class="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                <span>GitHub</span>
            </a>
            <a href="https://x.com/kumaritnesh" target="_blank" class="flex items-center gap-2 hover:text-teal-400 transition-colors group">
                <svg class="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
                <span>Twitter</span>
            </a>
            <a href="mailto:itneshkumar@gmail.com" class="flex items-center gap-2 hover:text-teal-400 transition-colors group">
                <span class="text-lg group-hover:scale-110 transition-transform">📧</span>
                <span>Email</span>
            </a>
        </div>
        <a href="/contact/#book" class="footer-book">Book session →</a>
    </footer>`;
}

function injectFooter() {
    let root = document.getElementById('footer-root');
    if (!root) {
        root = document.createElement('div');
        root.id = 'footer-root';
        document.body.appendChild(root);
    }
    root.innerHTML = renderFooter();
}

function initFilterButtons() {
    const buttons = Array.from(document.querySelectorAll('.filter-btn'));
    const cards = Array.from(document.querySelectorAll('.proj-card'));
    if (!buttons.length || !cards.length) return;

    // Each button belongs to a group (data-group, default "domain") that filters
    // the card attribute of the same name (space-separated values allowed); a card
    // shows when it matches every group.
    const groupOf = btn => btn.dataset.group || 'domain';
    const selected = {};
    buttons.forEach(btn => {
        const group = groupOf(btn);
        if (!(group in selected) || btn.classList.contains('active')) selected[group] = btn.dataset.filter || 'all';
    });

    const applyFilter = () => {
        cards.forEach(card => {
            const visible = Object.entries(selected).every(([group, filter]) => filter === 'all' || (card.dataset[group] || '').split(' ').includes(filter));
            card.style.display = visible ? '' : 'none';
        });
    };

    buttons.forEach(btn => {
        btn.addEventListener('click', (event) => {
            event.preventDefault();
            const group = groupOf(btn);
            buttons.filter(b => groupOf(b) === group).forEach(b => b.classList.toggle('active', b === btn));
            selected[group] = btn.dataset.filter || 'all';
            applyFilter();
        });
    });

    applyFilter();
}

function initWorkExperienceFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const experienceCards = document.querySelectorAll('.experience-card');
    
    if (!filterButtons.length || !experienceCards.length) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            experienceCards.forEach(card => {
                const cardType = card.getAttribute('data-type');
                
                if (filterValue === 'all' || cardType === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px)';
                    card.style.display = 'none';
                }
            });
        });
    });
}

function initHobbiesFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const hobbyCards = document.querySelectorAll('.hobby-card');
    const interestCards = document.querySelectorAll('.interest-card');
    const mainSectionTitle = document.getElementById('main-section-title');
    const secondarySectionTitle = document.getElementById('secondary-section-title');

    if (!filterButtons.length || (!hobbyCards.length && !interestCards.length)) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            let visibleHobbies = 0;
            let visibleInterests = 0;

            hobbyCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    visibleHobbies++;
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px)';
                    card.style.display = 'none';
                }
            });

            interestCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    visibleInterests++;
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px)';
                    card.style.display = 'none';
                }
            });

            if (mainSectionTitle) mainSectionTitle.style.display = visibleHobbies > 0 ? 'block' : 'none';
            if (secondarySectionTitle) secondarySectionTitle.style.display = visibleInterests > 0 ? 'block' : 'none';
        });
    });
}

function initEnhancements() {
    // Reading progress bar
    const bar = document.createElement('div');
    bar.className = 'reading-progress';
    document.body.prepend(bar);
    window.addEventListener('scroll', () => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
    }, { passive: true });

    // Scroll-to-top button
    const btn = document.createElement('button');
    btn.className = 'scroll-top-btn';
    btn.setAttribute('aria-label', 'Back to top');
    btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 15l-6-6-6 6"/></svg>';
    document.body.appendChild(btn);
    window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 300), { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // Scroll reveal for all card types
    const cardSelectors = [
        '.proj-card', '.experience-card', '.glass-card', '.hobby-card',
        '.pub-card', '.bio-card', '.channel-card', '.interest-card',
        '.learning-card', '.topic-card', '.opento-card', '.status-card',
        '.faq-item', '.stat-card'
    ];
    const cards = document.querySelectorAll(cardSelectors.join(', '));
    if (cards.length && 'IntersectionObserver' in window) {
        cards.forEach((el, i) => {
            el.classList.add('reveal');
            el.style.transitionDelay = Math.min(i % 6, 5) * 60 + 'ms';
        });
        const revealObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
        cards.forEach(el => revealObserver.observe(el));
    }

    // Count-up animation for stat numbers
    const statNums = document.querySelectorAll('.stat-card .text-3xl');
    if (statNums.length && 'IntersectionObserver' in window) {
        const countObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const raw = el.textContent.trim();
                const match = raw.match(/[\d.]+/);
                if (!match) return;
                const num = parseFloat(match[0]);
                const prefix = raw.slice(0, match.index);
                const suffix = raw.slice(match.index + match[0].length);
                const isInt = Number.isInteger(num);
                const dur = 1000;
                const t0 = performance.now();
                const step = ts => {
                    const p = Math.min((ts - t0) / dur, 1);
                    const v = num * (1 - Math.pow(1 - p, 3));
                    el.textContent = prefix + (isInt ? Math.round(v) : v.toFixed(1)) + suffix;
                    if (p < 1) requestAnimationFrame(step);
                };
                requestAnimationFrame(step);
                countObserver.unobserve(el);
            });
        }, { threshold: 0.6 });
        statNums.forEach(el => countObserver.observe(el));
    }
}

function injectPageMeta() {
    // SVG favicon — "IK" monogram in teal on dark background
    if (!document.querySelector('link[rel="icon"]')) {
        const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="%230f172a"/><text x="50%" y="54%" dominant-baseline="central" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="13" fill="%230d9488">IK</text></svg>';
        const link = document.createElement('link');
        link.rel = 'icon';
        link.type = 'image/svg+xml';
        link.href = 'data:image/svg+xml,' + svg;
        document.head.appendChild(link);
    }
    // OG image for social sharing previews
    if (!document.querySelector('meta[property="og:image"]')) {
        const meta = document.createElement('meta');
        meta.setAttribute('property', 'og:image');
        meta.content = 'https://itnesh.com/new.png';
        document.head.appendChild(meta);
    }
}

function initCopyEmail() {
    const emailLink = document.querySelector('a[href^="mailto:"]');
    if (!emailLink) return;
    const emailDisplay = emailLink.querySelector('.text-lg.font-bold');
    if (!emailDisplay) return;

    const email = emailDisplay.textContent.trim();
    const row = document.createElement('div');
    row.className = 'flex items-center gap-2';
    emailDisplay.parentNode.insertBefore(row, emailDisplay);
    row.appendChild(emailDisplay);

    const btn = document.createElement('button');
    btn.title = 'Copy email address';
    btn.className = 'text-slate-500 hover:text-teal-400 transition-colors flex-shrink-0 p-1';
    const iconCopy = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
    const iconDone = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>';
    btn.innerHTML = iconCopy;

    btn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        navigator.clipboard.writeText(email).then(() => {
            btn.innerHTML = iconDone;
            btn.style.color = '#0d9488';
            setTimeout(() => { btn.innerHTML = iconCopy; btn.style.color = ''; }, 2000);
        });
    });
    row.appendChild(btn);
}

function initFaqAccordion() {
    const items = document.querySelectorAll('.faq-item');
    if (!items.length) return;

    items.forEach(item => {
        const question = item.querySelector('h4');
        const answer = item.querySelector('p');
        if (!question || !answer) return;

        const header = document.createElement('div');
        header.className = 'flex items-center justify-between';
        question.parentNode.insertBefore(header, question);
        header.appendChild(question);

        const chevron = document.createElement('span');
        chevron.className = 'faq-toggle text-slate-500 flex-shrink-0 ml-4';
        chevron.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>';
        header.appendChild(chevron);

        const wrapper = document.createElement('div');
        wrapper.className = 'faq-content';
        answer.parentNode.insertBefore(wrapper, answer);
        wrapper.appendChild(answer);
        answer.style.paddingTop = '0.75rem';

        header.addEventListener('click', () => {
            const opening = !item.classList.contains('open');
            items.forEach(i => i.classList.remove('open'));
            if (opening) item.classList.add('open');
        });
    });
}

// Project counts: every element with data-count="projects" (all cards) or
// data-count="prod" (cards without data-stage="poc") is filled from the
// cards on the Projects page, so adding a card updates every page.
// The number written in the HTML stays as the fallback if the fetch fails.
function applyProjectCounts(doc) {
    const cards = doc.querySelectorAll('.proj-card');
    if (!cards.length) return;
    const counts = {
        projects: cards.length,
        prod: doc.querySelectorAll('.proj-card:not([data-stage="poc"])').length,
    };
    document.querySelectorAll('[data-count]').forEach(el => {
        const n = counts[el.dataset.count];
        if (n !== undefined) el.textContent = n;
    });
}

function initProjectCounts() {
    if (!document.querySelector('[data-count]')) return;
    if (document.querySelector('.proj-card')) {
        applyProjectCounts(document);
        return;
    }
    fetch('/projects/')
        .then(res => (res.ok ? res.text() : Promise.reject(res.status)))
        .then(html => applyProjectCounts(new DOMParser().parseFromString(html, 'text/html')))
        .catch(() => {});
}

// Mentorship booking form (contact page): the site is static, so requests are
// posted to a Google Apps Script web app in Itnesh's Google account, which
// emails them to his Gmail. Script: apps-script/booking.gs.
// Paste the web app URL (ends in /exec) below.
const BOOKING_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz4dTblbipXlHvgR-7dG873UTWHvNy73eIdtQ_P55x6P4HvAqR2LTokezwLdV-hS_8c/exec';

// Fills the date picker with the next few Saturdays and Sundays (from today on).
function renderWeekendDates(container, monthsAhead = 60) {
    // A month calendar: only upcoming Saturdays and Sundays can be picked.
    // Every month is rendered once and the arrows only show/hide them, so the
    // chosen date stays selected while browsing.
    const fmt = (d, opts) => d.toLocaleDateString('en-GB', opts);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let months = '', first = true;
    for (let m = 0; m < monthsAhead; m++) {
        const start = new Date(today.getFullYear(), today.getMonth() + m, 1);
        const daysInMonth = new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate();
        const lead = (start.getDay() + 6) % 7; // Monday-first grid
        let cells = '<span class="cal-blank"></span>'.repeat(lead);
        for (let d = 1; d <= daysInMonth; d++) {
            const day = new Date(start.getFullYear(), start.getMonth(), d);
            const weekend = day.getDay() === 0 || day.getDay() === 6;
            if (weekend && day >= today) {
                const value = fmt(day, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
                cells += `<label class="cal-day" title="${value}"><input type="radio" name="date" value="${value}"${first ? ' required' : ''}><span>${d}</span></label>`;
                first = false;
            } else {
                cells += `<span class="cal-off${day.getTime() === today.getTime() ? ' cal-today' : ''}">${d}</span>`;
            }
        }
        months += `<div class="cal-month" data-month="${m}"${m ? ' hidden' : ''}>` +
            `<div class="cal-head"><button type="button" class="cal-nav" data-step="-1" aria-label="Previous month"${m === 0 ? ' disabled' : ''}>‹</button>` +
            `<span class="cal-title">${fmt(start, { month: 'long', year: 'numeric' })}</span>` +
            `<button type="button" class="cal-nav" data-step="1" aria-label="Next month"${m === monthsAhead - 1 ? ' disabled' : ''}>›</button></div>` +
            `<div class="cal-grid">${['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((w, i) => `<span class="cal-dow${i > 4 ? ' cal-wkd' : ''}">${w}</span>`).join('')}${cells}</div></div>`;
    }
    container.innerHTML = `<div class="calendar">${months}<p class="cal-picked">No date picked yet.</p></div>`;

    const picked = container.querySelector('.cal-picked');
    container.addEventListener('click', e => {
        const nav = e.target.closest('.cal-nav');
        if (!nav || nav.disabled) return;
        const current = nav.closest('.cal-month');
        const next = container.querySelector(`.cal-month[data-month="${+current.dataset.month + +nav.dataset.step}"]`);
        if (!next) return;
        current.hidden = true;
        next.hidden = false;
    });
    container.addEventListener('change', e => {
        if (e.target.name === 'date') picked.innerHTML = `Selected: <strong>${e.target.value}</strong>`;
    });
    container.closest('form')?.addEventListener('reset', () => {
        picked.textContent = 'No date picked yet.';
        container.querySelectorAll('.cal-month').forEach((el, i) => { el.hidden = i > 0; });
    });
}

function initBookingForm() {
    const form = document.getElementById('booking-form');
    if (!form) return;
    const dates = document.getElementById('bk-dates');
    if (dates) renderWeekendDates(dates);
    const error = document.getElementById('bk-error');
    const status = document.getElementById('bk-status');
    const button = form.querySelector('button[type="submit"]');
    const buttonLabel = button.innerHTML;
    const showStatus = (text, ok) => {
        status.textContent = text;
        status.className = `text-sm mb-4 ${ok ? 'text-teal-400' : 'text-rose-400'}`;
    };

    // Clear a field's highlight as soon as it is filled in.
    form.addEventListener('input', e => {
        const el = e.target.closest('fieldset') || e.target;
        el.classList.remove('field-missing');
        if (!form.querySelector('.field-missing')) error.classList.add('hidden');
    });

    form.addEventListener('submit', async event => {
        event.preventDefault();
        status.classList.add('hidden');
        // Name exactly what is missing, and highlight that part of the form.
        form.querySelectorAll('.field-missing').forEach(el => el.classList.remove('field-missing'));
        const checks = [
            ['name', 'your name'],
            ['email', 'a valid email'],
            ['phone', 'a valid contact number'],
            ['topic', "what you'd like help with"],
            ['date', 'a weekend date'],
            ['slot', 'a preferred time'],
        ];
        const missing = checks.filter(([name]) => {
            const field = form.elements[name];
            if (name === 'phone') {
                // 7–15 digits; spaces, +, -, and brackets allowed.
                const digits = field.value.replace(/\D/g, '').length;
                return !/^\+?[\d\s()-]+$/.test(field.value.trim()) || digits < 7 || digits > 15;
            }
            return field instanceof RadioNodeList ? !field.value : !field.checkValidity();
        });
        if (missing.length) {
            const labels = missing.map(([, label]) => label);
            const list = labels.length > 1 ? `${labels.slice(0, -1).join(', ')} and ${labels.at(-1)}` : labels[0];
            error.textContent = `Please add ${list}.`;
            error.classList.remove('hidden');
            missing.forEach(([name]) => {
                const field = form.elements[name];
                const el = field instanceof RadioNodeList ? field[0].closest('fieldset') : field;
                if (el) el.classList.add('field-missing');
            });
            const first = form.elements[missing[0][0]];
            const target = first instanceof RadioNodeList ? first[0].closest('fieldset') : first;
            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            if (!(first instanceof RadioNodeList)) first.focus({ preventScroll: true });
            return;
        }
        error.classList.add('hidden');
        if (form.elements.botcheck.checked) return;
        if (!BOOKING_SCRIPT_URL) {
            showStatus('The booking form is not connected yet. Please email itneshkumar@gmail.com instead.', false);
            return;
        }

        const v = name => form.elements[name].value.trim();
        button.disabled = true;
        button.textContent = 'Sending…';
        try {
            // text/plain keeps this a "simple" request, which Apps Script accepts from other sites.
            const res = await fetch(BOOKING_SCRIPT_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({
                    name: v('name'),
                    email: v('email'),
                    phone: v('phone'),
                    topic: v('topic'),
                    date: v('date'),
                    slot: v('slot'),
                    notes: v('notes'),
                    botcheck: form.elements.botcheck.checked,
                }),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok || data.success === false) throw new Error(data.message || res.status);
            const firstName = v('name').split(' ')[0];
            form.reset();
            showStatus(`Thanks, ${firstName}! Your request is in. I'll email you within 24–48 hours to confirm the slot.`, true);
        } catch (err) {
            showStatus('Sorry, the request could not be sent. Please try again, or email itneshkumar@gmail.com.', false);
        } finally {
            button.disabled = false;
            button.innerHTML = buttonLabel;
        }
    });
}

function initPage() {
    injectPageMeta();
    initBookingForm();
    initProjectCounts();
    injectNav();
    injectFooter();
    initFilterButtons();
    initWorkExperienceFilters();
    initHobbiesFilters();
    initFaqAccordion();
    initCopyEmail();
    initEnhancements();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPage);
} else {
    initPage();
}