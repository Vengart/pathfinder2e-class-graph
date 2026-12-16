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

    /** Колонок под необычные и редкие справа. */
    const SIDE_COLS = 2;
    /**
     * Сколько колонок обычных классов помещается в ширину окна (вместе с двумя колонками справа). Чем шире
     * окно, тем больше колонок и меньше рядов — при 1280px все классы видны без прокрутки. 0 — узкое окно:
     * разделы друг под другом (style.css, @media).
     */
    function mainCols(common) {
        const css = getComputedStyle(page);
        const px = (v) => parseFloat(css.getPropertyValue(v));
        const card = px('--card-w'), gap = px('--card-gap'), spacer = px('--side-gap');
        const room = document.documentElement.clientWidth - 2 * parseFloat(css.paddingLeft);
        for (let n = Math.min(common, 13); n >= 4; n--) {
            if ((n + SIDE_COLS) * card + (n + SIDE_COLS) * gap + spacer > room) continue;
            // ряды поровну: при 12 колонках на 26 классов вышло бы 12 + 12 + 2 — берём 9 + 9 + 8
            return Math.ceil(common / Math.ceil(common / n));
        }
        return 0;
    }
    let cols = -1;

    function card(c) {
        const name = c.names[lang] || c.names.aon;
        const lvl = savedLevel(c.id);
        return `<a class="class-card" href="?class=${esc(c.id)}">` +
            `<span class="class-card-art"${c.image ? ` style="background-image:url('images/${esc(c.image)}')"` : ''}></span>` +
            `<span class="class-card-name">${esc(name)}</span>` +
            `<span class="class-card-en"${name === c.names.aon ? ' aria-hidden="true" style="visibility:hidden"' : ''}>${esc(c.names.aon)}</span>` +
            `<span class="class-card-build"${lvl ? ' title="Есть сохранённая сборка"' : ''}>${lvl ? `сборка · ${lvl} ур.` : ''}</span>` +
            '</a>';
    }

    function render() {
        // порядок — по английскому названию, как на AoN: при смене перевода карточки остаются на местах
        const lists = RARITIES.map(([rarity, title]) => ({ rarity, title,
            list: INDEX.classes.filter((c) => c.rarity === rarity).sort((a, b) => a.names.aon.localeCompare(b.names.aon, 'en')) }))
            .filter((g) => g.list.length);
        cols = mainCols(lists[0].list.length);
        if (cols) {
            // одна сетка на всё: ряды карточек общие, заголовок раздела — в промежутке над его первым рядом,
            // поэтому карточки справа (необычные, редкие) стоят вровень с рядами обычных
            const at = (row, col, span = 1) => `style="grid-row:${row};grid-column:${col} / span ${span}"`;
            let html = '';
            lists.forEach((g, gi) => {
                const side = gi > 0;
                const width = side ? SIDE_COLS : cols;
                const col0 = side ? cols + 2 : 1;          // колонка cols + 1 — промежуток между разделами
                const row0 = side ? (gi === 1 ? 1 : lists[gi - 1].lastRow + 1) : 1;
                html += `<h2 class="home-head rarity-${g.rarity}" ${at(row0, col0, width)}>${g.title}</h2>`;
                g.list.forEach((c, i) => {
                    html += card(c).replace('<a class="class-card"', `<a class="class-card rarity-${g.rarity}" ${at(row0 + Math.floor(i / width), col0 + (i % width))}`);
                });
                g.lastRow = row0 + Math.ceil(g.list.length / width) - 1;
            });
            main.innerHTML = `<div class="home-grid" style="grid-template-columns:repeat(${cols}, var(--card-w)) var(--side-gap) repeat(${SIDE_COLS}, var(--card-w))">${html}</div>`;
        } else {
            const groups = lists.map((g) => `<section class="home-group rarity-${g.rarity}"><h2>${g.title}</h2><div class="class-grid">${g.list.map(card).join('')}</div></section>`);
            // обычные — сверху, необычные и редкие — под ними
            main.innerHTML = `<div class="home-col">${groups[0]}</div><div class="home-col home-col-side">${groups.slice(1).join('')}</div>`;
        }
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
    // ширина окна изменилась — может поменяться число колонок
    window.addEventListener('resize', () => {
        if (mainCols(INDEX.classes.filter((c) => c.rarity === 'common').length) !== cols) render();
        else fitNames();
    });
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
