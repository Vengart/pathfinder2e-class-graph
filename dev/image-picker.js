// ============================================================
// Инструмент разработчика: выбор иконки узла (черты, ветки, корня, карточки выбора).
// Подключается только при ?dev в адресе (см. загрузчик в index.html) и работает только через
// node tools/serve.mjs: сервер пишет выбор в data/<класс>/manual/images.json и пересобирает класс.
//
// Как пользоваться: ЛКМ по узлу → в правой панели раздел «Иконка (dev)» → «Выбрать…» → клик по картинке.
// Черты хранятся по английскому названию (images.json → feats), остальные узлы — по id (→ nodes).
// Черта без своей иконки показывает иконку своей ветки; «Сбросить» возвращает к ней.
// ============================================================
(function () {
    const RESTORE_KEY = 'pf2e-dev-restore';
    const api = (p) => `/__dev/${p}?class=${encodeURIComponent(CLASS_ID)}`;
    let files = [], manual = { nodes: {}, feats: {} }, ready = false;

    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'dev/image-picker.css';
    document.head.appendChild(css);
    document.body.classList.add('dev-mode');

    const slot = (n) => (n.kind === 'feat' ? { section: 'feats', key: n.nameEn } : { section: 'nodes', key: n.id });
    const own = (n) => { const s = slot(n); return manual[s.section]?.[s.key] || null; };

    // ---------- раздел в правой панели ----------
    const baseOpen = openDetails;
    openDetails = function (n) {
        baseOpen(n);
        const box = document.createElement('section');
        box.className = 'dev-image';
        const mine = own(n);
        const from = !mine && n.image && n.theme ? NODES.get(n.theme) : null;
        const origin = mine ? 'своя' : from ? `от ветки «${from.name}»` : n.image ? 'по умолчанию' : 'нет';
        box.innerHTML =
            `<h4>Иконка <span class="dev-tag">dev</span></h4>` +
            `<div class="dev-image-row">` +
            `<span class="dev-thumb" style="${n.image ? `background-image:url('images/${n.image}')` : ''}"></span>` +
            `<div class="dev-image-info"><code>${esc(n.image || '—')}</code><small>${esc(origin)} · ${esc(slot(n).section)}: ${esc(slot(n).key)}</small></div>` +
            `</div>` +
            `<div class="dev-image-actions">` +
            `<button type="button" class="btn" data-dev="pick"${ready ? '' : ' disabled'}>Выбрать…</button>` +
            (mine ? `<button type="button" class="btn ghost" data-dev="reset">Сбросить</button>` : '') +
            `</div>` +
            (ready ? '' : `<small class="dev-warn">Нет связи с dev-сервером: запустите node tools/serve.mjs</small>`);
        box.querySelector('[data-dev="pick"]').addEventListener('click', () => openPicker(n));
        box.querySelector('[data-dev="reset"]')?.addEventListener('click', () => save(n, null));
        $('#details-content').appendChild(box);
    };

    // ---------- окно выбора ----------
    const modal = document.createElement('div');
    modal.className = 'dev-picker hidden';
    modal.innerHTML =
        `<div class="dev-picker-box frame" role="dialog" aria-modal="true" aria-label="Выбор иконки">` +
        `<header><strong class="dev-picker-title"></strong>` +
        `<input type="search" class="dev-search" placeholder="Поиск по имени файла…">` +
        `<select class="dev-folder"></select>` +
        `<button type="button" class="icon-btn dev-close" aria-label="Закрыть">✕</button></header>` +
        `<div class="dev-grid"></div></div>`;
    document.body.appendChild(modal);
    const grid = modal.querySelector('.dev-grid'), search = modal.querySelector('.dev-search'), folder = modal.querySelector('.dev-folder');
    let target = null;

    const dirOf = (f) => (f.includes('/') ? f.slice(0, f.lastIndexOf('/')) : '');
    function fillGrid() {
        const q = search.value.trim().toLowerCase(), d = folder.value;
        grid.innerHTML = files
            .filter((f) => (d === '*' || dirOf(f) === d) && (!q || f.toLowerCase().includes(q)))
            .map((f) => `<button type="button" class="dev-cell${f === target.image ? ' current' : ''}" data-file="${esc(f)}" title="${esc(f)}">` +
                `<img loading="lazy" src="images/${esc(f)}" alt=""><span>${esc(f.slice(f.lastIndexOf('/') + 1))}</span></button>`)
            .join('') || '<p class="dev-empty">Ничего не найдено</p>';
    }
    function openPicker(n) {
        target = n;
        modal.querySelector('.dev-picker-title').textContent = n.name;
        const dirs = [...new Set(files.map(dirOf))];
        // по умолчанию — папка текущей иконки
        const cur = n.image ? dirOf(n.image) : '*';
        folder.innerHTML = `<option value="*">все папки (${files.length})</option>` +
            dirs.map((d) => `<option value="${esc(d)}">${esc(d || 'images/')} (${files.filter((f) => dirOf(f) === d).length})</option>`).join('');
        folder.value = dirs.includes(cur) ? cur : '*';
        search.value = '';
        fillGrid();
        modal.classList.remove('hidden');
        search.focus();
        grid.querySelector('.current')?.scrollIntoView({ block: 'center' });
    }
    const closePicker = () => { modal.classList.add('hidden'); target = null; };
    search.addEventListener('input', fillGrid);
    folder.addEventListener('change', fillGrid);
    modal.querySelector('.dev-close').addEventListener('click', closePicker);
    modal.addEventListener('pointerdown', (ev) => { if (ev.target === modal) closePicker(); });
    document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && target) { ev.stopPropagation(); closePicker(); } }, true);
    grid.addEventListener('click', (ev) => {
        const c = ev.target.closest('[data-file]');
        if (c && target) save(target, c.dataset.file);
    });

    // ---------- сохранение: images.json → пересборка → перезагрузка с тем же видом ----------
    async function save(n, image) {
        modal.classList.add('busy');
        try {
            const r = await fetch(api('image'), {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...slot(n), image }),
            });
            const j = await r.json();
            if (!r.ok) throw new Error(j.error || r.status);
            try { sessionStorage.setItem(RESTORE_KEY, JSON.stringify({ sel: n.id, cam: { x: cam.x, y: cam.y, k: cam.k } })); } catch { /* нет доступа */ }
            location.reload();
        } catch (e) {
            modal.classList.remove('busy');
            toast(`Не сохранилось: ${e.message}`, true);
        }
    }

    // ---------- старт ----------
    let restore = null;
    try { restore = JSON.parse(sessionStorage.getItem(RESTORE_KEY)); sessionStorage.removeItem(RESTORE_KEY); } catch { /* нет */ }
    if (restore?.cam) { Object.assign(cam, restore.cam); applyCam(); }

    fetch(api('images'))
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
        .then((j) => { files = j.files; manual = j.manual; ready = true; })
        .catch(() => toast('Режим dev: нет связи с node tools/serve.mjs — выбор иконок недоступен', true))
        .finally(() => {
            const n = restore?.sel && NODES.get(restore.sel);
            if (n) openDetails(n);
            else refreshDetails();
        });
})();
