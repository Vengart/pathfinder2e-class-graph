'use strict';
// ============================================================
// Стартовая страница (index.html без ?class=…): карточки классов по редкости, как на Archives of Nethys.
// Список, значки и названия — data/classes.js (tools/build-class-index.mjs).
// ============================================================
(function () {
    const INDEX = window.CLASS_INDEX;
    const LANG_KEY = 'pf2e-lang';
    const RARITIES = [['common', 'Обычные'], ['uncommon', 'Необычные'], ['rare', 'Редкие']];
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

    let lang = 'aon';
    try { lang = localStorage.getItem(LANG_KEY) || lang; } catch { /* нет доступа */ }
    if (!INDEX.langs.some((l) => l.id === lang)) lang = 'aon';

    /** Уровень сохранённой сборки класса (ключ app.js) — если в ней что-то выбрано. */
    function savedLevel(id) {
        try {
            const raw = localStorage.getItem(`pf2e-${id}-build-v2`);
            const m = raw && raw.match(/^(\d+)\.(.+)$/);
            return m ? Number(m[1]) : 0;
        } catch { return 0; }
    }

    const page = document.createElement('div');
    page.className = 'home-page';
    page.innerHTML = `
        <header class="home-hdr">
            <div>
                <h1>Деревья классовых черт</h1>
                <div class="hdr-sub">Pathfinder 2e · выберите класс</div>
            </div>
            <div class="lang-switch" role="radiogroup" aria-label="Перевод">${INDEX.langs.map((l) =>
                `<button type="button" class="lang-btn" role="radio" data-lang="${esc(l.id)}" title="${esc(l.title)}">${esc(l.label)}</button>`).join('')}</div>
        </header>
        <main class="home-main"></main>`;
    document.documentElement.classList.add('home-mode');
    document.body.classList.add('home-mode');
    document.body.appendChild(page);
    const main = page.querySelector('.home-main');

    function render() {
        const name = (c) => c.names[lang] || c.names.aon;
        // порядок — по английскому названию, как на AoN: при смене перевода карточки остаются на местах
        const groups = RARITIES.map(([rarity, title]) => {
            const list = INDEX.classes.filter((c) => c.rarity === rarity).sort((a, b) => a.names.aon.localeCompare(b.names.aon, 'en'));
            if (!list.length) return '';
            return `<section class="home-group rarity-${rarity}"><h2>${title}</h2><div class="class-grid">${list.map((c) => {
                const lvl = savedLevel(c.id);
                return `<a class="class-card" href="?class=${esc(c.id)}">` +
                    `<span class="class-card-art"${c.image ? ` style="background-image:url('images/${esc(c.image)}')"` : ''}></span>` +
                    `<span class="class-card-name">${esc(name(c))}</span>` +
                    `<span class="class-card-en"${name(c) === c.names.aon ? ' aria-hidden="true" style="visibility:hidden"' : ''}>${esc(c.names.aon)}</span>` +
                    `<span class="class-card-build"${lvl ? ' title="Есть сохранённая сборка"' : ''}>${lvl ? `сборка · ${lvl} ур.` : ''}</span>` +
                    '</a>';
            }).join('')}</div></section>`;
        });
        // обычные — слева, необычные и редкие — колонкой справа
        main.innerHTML = `<div class="home-col">${groups[0]}</div><div class="home-col home-col-side">${groups.slice(1).join('')}</div>`;
        fitNames();
        for (const b of page.querySelectorAll('.lang-btn')) {
            const on = b.dataset.lang === lang;
            b.classList.toggle('active', on);
            b.setAttribute('aria-checked', String(on));
        }
    }
    /** Название класса — в одну строку: не помещается в карточку — шрифт меньше ровно настолько, насколько нужно. */
    function fitNames() {
        for (const el of main.querySelectorAll('.class-card-name')) {
            el.style.fontSize = '';
            const room = el.clientWidth, need = el.scrollWidth;
            if (need > room) el.style.fontSize = `${(parseFloat(getComputedStyle(el).fontSize) * room / need).toFixed(2)}px`;
        }
    }
    // шрифт заголовков может догрузиться позже — тогда ширина названий другая
    document.fonts?.ready.then(fitNames);
    window.addEventListener('resize', fitNames);
    page.querySelector('.lang-switch').addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-lang]');
        if (!b || b.dataset.lang === lang) return;
        lang = b.dataset.lang;
        try { localStorage.setItem(LANG_KEY, lang); } catch { /* нет доступа */ }
        render();
    });
    document.title = 'Деревья классовых черт PF2e';
    render();
})();
