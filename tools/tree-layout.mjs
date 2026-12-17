// ============================================================
// Раскладка «дерево со стволами»: часть тем растёт от корня вверх, часть — вниз.
// У каждого уровня черт — ровно одна строка; сетка уровней в обеих половинах общая и без пропусков.
//
//   ур.4    o─┐   o─┐        ← у цепочки свой ствол на границе дорожек
//   ур.2  o─┤─o   ├─o
//   ур.1  o─┼─o o─┤          ← черты темы — «ёлочкой» по обе стороны ствола
//       [Метамагия] [Бой]    ← темы
//   ────────┴───┬────┘       ← шина
//             Корень
//
// Связи — ломаные: ствол идёт по границе между дорожками (мимо узлов и подписей), к черте —
// горизонталь по её строке или, если по строке мешают, по просвету перед строкой («рельс»).
// Подписи — под узлами.
//
// Темы — не прямоугольники: широкие строки у них на разных уровнях. Поэтому темы придвигаются
// друг к другу по контуру, на каждой высоте отдельно (packHalf): широкий уровень одной темы
// заходит туда, где у соседней узко. Перебираются (chooseLayout) раскладка каждой темы
// (themeVariants), деление тем на верх и низ и их порядок. Случайность — с постоянным зерном:
// одинаковые данные дают одинаковую раскладку.
// ============================================================

export const GEOMETRY = {
    SIZE: { root: 120, hub: 84, feat: 62, group: 78, option: 64 },
    CAPTION: {
        root: { fs: 28, maxW: 260, lines: 1 },
        hub: { fs: 19, maxW: 170, lines: 2 },
        feat: { fs: 15, maxW: 150, lines: 2 },
        group: { fs: 19, maxW: 170, lines: 2 },
        option: { fs: 17, maxW: 170, lines: 2 },
    },
    CAPTION_GAP: 8,
    CHAR_W: 0.7,
    STEP: 200,      // шаг между дорожками; вертикали связей — посередине между ними (подпись ≤ 150 их не задевает)
    ROW: 130,       // шаг между строками уровней
    HUB_Y: 300,     // строка тем (над корнем)
    BUS_GAP: 110,   // шина под темами
    COL_GAP: 70,    // наименьший просвет между соседними темами (узлами, подписями, связями) на любой высоте
};
const G = GEOMETRY;

/** Порядок тем поборника слева направо — начальный вариант перебора (другие классы передают свой). */
const THEME_ORDER = ['theme-cause', 'theme-sanct', 'theme-aura', 'theme-combat', 'theme-shield',
    'theme-blessing', 'theme-devotion', 'theme-faith', 'theme-steed'];

const SLICE = 10;          // контур темы считается полосами такой высоты
const RESTARTS = 24;       // перебор сочетаний: столько случайных начал…
const ITERS = 500;         // …и столько улучшающих шагов от каждого
const COST_W = 15;         // цена изгибов и обходов связей (в пикселях ширины за единицу)
const EMPTY_W = 4;         // пустая строка у корня половины стоит как столько лишних строк
const EVEN_LEVELS = [1, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20];   // уровни классовых черт

export function captionBox(n) {
    if (n.kind === 'root') return { w: 0, h: 0 };
    const c = G.CAPTION[n.kind] || G.CAPTION.feat;
    const full = n.name.length * c.fs * G.CHAR_W;
    const lines = full <= c.maxW ? 1 : 2;
    return { w: Math.ceil(lines === 1 ? full : c.maxW), h: Math.ceil(lines * c.fs * 1.15) };
}

export function computeTreeLayout(nodes, edges, { log = false, themeOrder = THEME_ORDER } = {}) {
    const byId = new Map(nodes.map((n) => [n.id, n]));
    const kids = new Map(nodes.map((n) => [n.id, []]));
    for (const n of nodes) if (n.kind === 'feat' && n.parentId) kids.get(n.parentId).push(n.id);
    const byLevel = (a, b) => byId.get(a).level - byId.get(b).level || byId.get(a).id.localeCompare(byId.get(b).id);
    for (const list of kids.values()) list.sort(byLevel);

    const hubs = themeOrder.filter((id) => byId.has(id));
    for (const n of nodes) if (n.kind === 'hub' && !hubs.includes(n.id)) hubs.push(n.id);
    const variants = new Map(hubs.map((hub) => [hub, themeVariants(hub, byId, kids)]));
    const levelsOf = new Map(hubs.map((hub) => [hub, [...new Set([...variants.get(hub)[0].place.keys()].map((id) => byId.get(id).level))]]));

    // Общая сетка уровней: одинаковая в обеих половинах и без пропусков — уровень, на котором
    // у половины нет черт, остаётся пустой строкой (после 16-го — 18-й, а не сразу 20-й).
    // Ветка, начинающаяся поздно (с 10-го), стоит на строке своего уровня, а не у самой темы.
    const allLevels = [...new Set(hubs.flatMap((h) => levelsOf.get(h)))];
    const gridLevels = [...new Set([...allLevels, ...EVEN_LEVELS.filter((l) => l >= Math.min(...allLevels) && l <= Math.max(...allLevels))])]
        .sort((a, b) => a - b);

    /** Строки половины дерева: общая сетка от первого уровня до последнего уровня её тем. */
    function halfFrame(cols, v) {
        const own = cols.flatMap((h) => levelsOf.get(h));
        const levels = gridLevels.filter((l) => l <= Math.max(-Infinity, ...own));
        const hy = v * G.HUB_Y;
        const rowY = new Map(levels.map((lv, i) => [lv, hy + v * (i + 1) * G.ROW]));
        // пустые строки у самого корня половины — дерево там выглядит оборванным
        const empty = levels.filter((l) => l < Math.min(Infinity, ...own)).length;
        return { levels, hy, rowY, v, empty, key: levels.join(',') };
    }

    /** Узлы и связи одной темы со стволом в x = hx. */
    function themeGeometry(hub, variant, frame, hx) {
        const { hy, rowY, v } = frame;
        const pos = new Map([[hub, [hx, hy]]]);
        for (const [id, p] of variant.place) pos.set(id, [Math.round(hx + (p.lane + 0.5) * G.STEP), rowY.get(byId.get(id).level)]);
        const paths = new Map();
        for (const [id, me] of variant.place) {
            const pid = byId.get(id).parentId, [px, py] = pos.get(pid), [nx, ny] = pos.get(id);
            const sx = Math.round(hx + (pid === hub ? 0 : variant.place.get(pid).spine) * G.STEP);
            if (me.rail === undefined) paths.set(`${pid}>${id}`, cleanPath([[px, py], [sx, py], [sx, ny], [nx, ny]]));
            else {
                const ex = Math.round(hx + me.rail * G.STEP), ry = ny - v * (v > 0 ? RAIL_UP : RAIL_DOWN);
                paths.set(`${pid}>${id}`, cleanPath([[px, py], [sx, py], [sx, ry], [ex, ry], [ex, ny], [nx, ny]]));
            }
        }
        return { pos, paths };
    }

    /** Контур темы со стволом в x = 0: для каждой полосы высоты — самая левая и самая правая занятая точка. */
    function themeContour(hub, variant, frame) {
        const { pos, paths } = themeGeometry(hub, variant, frame, 0);
        const L = new Map(), R = new Map();
        const add = (x0, y0, x1, y1) => {
            const k0 = Math.floor(Math.min(y0, y1) / SLICE), k1 = Math.floor(Math.max(y0, y1) / SLICE);
            for (let k = k0; k <= k1; k++) {
                if (!(L.get(k) <= x0)) L.set(k, x0);
                if (!(R.get(k) >= x1)) R.set(k, x1);
            }
        };
        for (const [id, [x, y]] of pos) {
            const n = byId.get(id), r = (G.SIZE[n.kind] || G.SIZE.feat) / 2, c = captionBox(n);
            add(x - r, y - r, x + r, y + r);
            if (n.kind === 'hub') add(x + r + G.CAPTION_GAP, y - c.h / 2, x + r + G.CAPTION_GAP + c.w, y + c.h / 2);
            else add(x - c.w / 2, y + r + G.CAPTION_GAP, x + c.w / 2, y + r + G.CAPTION_GAP + c.h);
        }
        for (const pts of paths.values()) {
            for (let i = 1; i < pts.length; i++) {
                const [a, b] = [pts[i - 1], pts[i]];
                add(Math.min(a[0], b[0]) - 3, a[1], Math.max(a[0], b[0]) + 3, b[1]);
            }
        }
        return { L, R };
    }

    /** Темы половины слева направо, каждая — вплотную к контуру уже поставленных. */
    function packHalf(contours) {
        const acc = new Map();   // полоса → правый край уже поставленных тем
        const xs = [];
        let minL = Infinity, maxR = -Infinity;
        for (const { L, R } of contours) {
            let x = xs.length ? xs[xs.length - 1] : 0;
            for (const [k, l] of L) if (acc.has(k)) x = Math.max(x, acc.get(k) - l + G.COL_GAP);
            xs.push(x);
            for (const [k, r] of R) acc.set(k, Math.max(acc.get(k) ?? -Infinity, r + x));
            for (const l of L.values()) minL = Math.min(minL, l + x);
            for (const r of R.values()) maxR = Math.max(maxR, r + x);
        }
        return { xs, minL, maxR, width: contours.length ? maxR - minL : 0 };
    }

    // ---------- перебор: раскладки тем, деление на верх и низ, порядок ----------
    const contourCache = new Map();
    function evaluate(cfg) {
        let width = 0, rows = 0, cost = 0;
        const parts = [];
        for (const v of [-1, 1]) {
            const cols = cfg.order.filter((h) => cfg.up.has(h) === (v < 0));
            const frame = halfFrame(cols, v);
            const contours = cols.map((hub) => {
                const k = cfg.pick.get(hub), key = `${hub}#${k}#${frame.key}#${v}`;
                if (!contourCache.has(key)) contourCache.set(key, themeContour(hub, variants.get(hub)[k], frame));
                cost += variants.get(hub)[k].cost;
                return contourCache.get(key);
            });
            const pack = packHalf(contours);
            parts.push({ v, cols, frame, pack });
            width = Math.max(width, pack.width);
            rows += frame.levels.length + EMPTY_W * frame.empty;
        }
        const height = rows * G.ROW + 2 * G.HUB_Y;
        const score = width + height + 0.2 * Math.abs(parts[0].pack.width - parts[1].pack.width) + COST_W * cost;
        return { score, width, height, parts };
    }
    function chooseLayout() {
        const rnd = seeded(20240611);
        const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
        let best = null;
        for (let s = 0; s < RESTARTS; s++) {
            const up = new Set(s === 0 ? hubs.slice(0, Math.ceil(hubs.length / 2)) : hubs.filter(() => rnd() < 0.5));
            if (!up.size || up.size === hubs.length) continue;
            const order = s === 0 ? [...hubs] : [...hubs].sort(() => rnd() - 0.5);
            let cur = { up, order, pick: new Map(hubs.map((h) => [h, s === 0 ? 0 : Math.floor(rnd() * variants.get(h).length)])) };
            let curScore = evaluate(cur).score;
            for (let it = 0; it < ITERS; it++) {
                const next = { up: new Set(cur.up), order: [...cur.order], pick: new Map(cur.pick) };
                const move = rnd();
                if (move < 0.2) {
                    const h = pick(hubs);
                    if (next.up.has(h)) next.up.delete(h); else next.up.add(h);
                    if (!next.up.size || next.up.size === hubs.length) continue;
                } else if (move < 0.5) {
                    const i = Math.floor(rnd() * hubs.length), j = Math.floor(rnd() * hubs.length);
                    [next.order[i], next.order[j]] = [next.order[j], next.order[i]];
                } else {
                    const h = pick(hubs);
                    next.pick.set(h, Math.floor(rnd() * variants.get(h).length));
                }
                const sc = evaluate(next).score;
                if (sc <= curScore) { cur = next; curScore = sc; }
            }
            if (!best || curScore < best.score) best = { ...cur, score: curScore };
        }
        return best;
    }

    const cfg = chooseLayout();
    const result = evaluate(cfg);

    // ---------- координаты и связи ----------
    const setPos = (id, x, y) => { const n = byId.get(id); n.x = Math.round(x); n.y = Math.round(y); };
    const paths = new Map(); // "from>to" → точки ломаной
    setPos('root', 0, 0);
    const gridHalves = [];   // строки уровней каждой половины — для линии «Текущий уровень» (meta.grid)
    for (const { v, cols, frame, pack } of result.parts) {
        const shift = -Math.round((pack.minL + pack.maxR) / 2);
        const busY = v * (G.HUB_Y - G.BUS_GAP);
        const ids = [];
        cols.forEach((hub, i) => {
            const hx = pack.xs[i] + shift;
            const geo = themeGeometry(hub, variants.get(hub)[cfg.pick.get(hub)], frame, hx);
            for (const [id, [x, y]] of geo.pos) { setPos(id, x, y); ids.push(id); }
            for (const [k, p] of geo.paths) paths.set(k, p);
            paths.set(`root>${hub}`, cleanPath([[0, 0], [0, busY], [hx, busY], [hx, frame.hy]]));
        });
        if (frame.levels.length) {
            // линия идёт в просвете за строкой последнего доступного уровня: ниже его подписей
            // (нижняя половина) или между ним и подписями следующей строки (верхняя)
            const nodeH = G.SIZE.feat / 2, capBottom = nodeH + G.CAPTION_GAP + G.CAPTION.feat.lines * G.CAPTION.feat.fs * 1.15;
            const after = v > 0 ? (capBottom + G.ROW - nodeH) / 2 : (capBottom - G.ROW - nodeH) / 2;
            const xs = ids.map((id) => byId.get(id).x);
            gridHalves.push({
                v, after: Math.round(after), start: Math.round(frame.hy + v * G.ROW / 2),
                minX: Math.min(...xs) - G.STEP / 2, maxX: Math.max(...xs) + G.STEP / 2,
                rows: frame.levels.map((lv) => ({ level: lv, y: frame.rowY.get(lv) })),
            });
        }
    }

    // связи: основные — по ломаным дерева; дополнительные (вторая черта-критерий,
    // например «любая клятва») на холсте не рисуются — они есть в подсказке
    const drawn = [];
    for (const e of edges) {
        const p = paths.get(`${e.from}>${e.to}`);
        if (p) drawn.push({ ...e, points: p });
    }
    edges.length = 0;
    edges.push(...drawn);

    for (const n of nodes) {
        if (n.kind === 'feat' || n.kind === 'hub') {
            n.captionSide = n.kind === 'hub' ? 'right' : 'below';
            n.captionW = captionBox(n).w;
        }
    }

    const stats = checkLayout(nodes, drawn);
    const placed = nodes.filter((n) => n.x !== undefined && (n.kind === 'feat' || n.kind === 'hub' || n.kind === 'root'));
    const bounds = {
        minX: Math.min(...placed.map((n) => n.x)) - 120, maxX: Math.max(...placed.map((n) => n.x)) + 120,
        minY: Math.min(...placed.map((n) => n.y)) - 90, maxY: Math.max(...placed.map((n) => n.y)) + 110,
    };
    if (log) {
        const names = (v) => result.parts.find((p) => p.v === v).cols.map((h) => byId.get(h).name).join(', ');
        console.log(`  дерево: ${hubs.length} тем, ширина ${Math.round(bounds.maxX - bounds.minX)}px, ` +
            `высота ${Math.round(bounds.maxY - bounds.minY)}px; наложений узлов ${stats.overlaps}, ` +
            `задетых подписей ${stats.captions}, пересечений связей ${stats.crossings}`);
        console.log(`  сверху: ${names(-1)}; снизу: ${names(1)}`);
    }
    return { stats, bounds, grid: { halves: gridHalves } };
}

// ---------- раскладка одной темы ----------

/** Порядковый ключ строки (у каждого уровня одна строка). */
const rowKey = (level, sub) => level * 10 + sub;
// просвет между строками: столько над центром узла (между ним и подписями строки выше) и под ним
const RAIL_UP = 40, RAIL_DOWN = G.ROW - RAIL_UP;
const MAX_SUB = 1;        // строк у одного уровня
const MAX_LANES = 12;     // наибольшая ширина темы в дорожках
const TRIES = 600;        // попыток на каждую ширину
const TRIES_HARD = 20000; // попыток во втором проходе (если ни одна ширина не подошла)
const KEEP = 3;           // столько лучших несхожих раскладок каждой ширины идёт в перебор

/** Детерминированный генератор случайных чисел: одинаковые данные → одинаковая раскладка. */
function seeded(seed) {
    let a = seed >>> 0;
    return () => {
        a = (a + 0x6D2B79F5) >>> 0;
        let t = Math.imul(a ^ (a >>> 15), a | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

/**
 * Раскладки темы шириной от наименьшей возможной до MAX_LANES дорожек. Дорожка i занимает место
 * между границами i и i+1, ствол темы — граница 0. Ствол черты с потомками — граница с той стороны,
 * куда не приходит её связь. Черты ставятся по одной в самую дешёвую свободную клетку; порядок
 * перебирается (TRIES раз). Для каждой ширины остаются KEEP самых простых несхожих раскладок
 * и их зеркальные копии — из них chooseLayout выбирает ту, что лучше ляжет рядом с соседями.
 */
function themeVariants(hub, byId, kids) {
    const all = [];
    const collect = (id) => { for (const c of kids.get(id)) { all.push(c); collect(c); } };
    collect(hub);
    const perLevel = new Map();
    for (const id of all) perLevel.set(byId.get(id).level, (perLevel.get(byId.get(id).level) || 0) + 1);
    const out = [], seen = new Set();
    const add = (place, cost) => {
        const sig = [...place].map(([id, p]) => `${id}:${p.lane}`).sort().join(' ');
        if (seen.has(sig)) return false;
        seen.add(sig);
        out.push({ place, cost });
        return true;
    };
    const mirror = (place) => new Map([...place].map(([id, p]) => [id, {
        ...p, lane: -1 - p.lane, spine: -p.spine, ...(p.rail === undefined ? {} : { rail: -p.rail }),
    }]));
    // hard — второй проход для тем, где у одной черты много продолжений (у монаха Qi Spells — 18):
    // ранние цепочки уводятся дальше от ствола, попыток гораздо больше
    const pass = (hard) => { for (let width = Math.max(1, ...perLevel.values()); width <= MAX_LANES; width++) {
        const rnd = seeded(width * 7919 + (hard ? 1 : 0));
        const found = [];
        for (let t = 0; t < (hard ? TRIES_HARD : TRIES); t++) {
            const r = placeTheme(hub, all, width, byId, kids, rnd, hard);
            if (r) found.push(r);
        }
        found.sort((a, b) => a.score - b.score);
        let kept = 0;
        for (const r of found) {
            if (kept >= KEEP) break;
            const cost = r.score - r.count * 100;
            if (add(r.place, cost)) { add(mirror(r.place), cost); kept++; }
        }
        if (hard && out.length >= 4 * KEEP) break;
    } };
    pass(false);
    if (!out.length) pass(true);
    if (!out.length) throw new Error(`раскладка: тема ${hub} не уместилась в ${MAX_LANES} дорожек`);
    out.sort((a, b) => a.cost - b.cost);
    return out;
}

function placeTheme(hub, all, width, byId, kids, rnd, hard = false) {
    const place = new Map([[hub, { lane: 0, row: -1, spine: 0 }]]);
    const cells = new Set();          // "дорожка|строка": узел или проходящая горизонталь
    const spines = new Map();         // граница → [{ owner, from, to }] — вертикали
    const rails = new Map();          // "дорожка|строка" → чья связь идёт в просвете перед строкой
    const crossed = new Map();        // граница → [{ owner, row }] — горизонтали поперёк границы
    const at = (m, b) => m.get(b) || [];
    const push = (m, b, x) => { if (!m.has(b)) m.set(b, []); m.get(b).push(x); };
    let lo = 0, hi = -1, cost = 0;
    /** Можно ли провести связь p → клетка; возвращает границы и клетки по пути. */
    /** Связь в обход: по просвету перед строкой (строка − 0.5) и вниз по границе у самой клетки. */
    const rail = (pid, lane, row) => {
        const p = place.get(pid), b = p.spine, right = lane >= b, r = row - 0.5, end = right ? lane : lane + 1;
        if (end === b || cells.has(`${lane}|${row}`)) return null;
        if (at(spines, b).some((s) => s.owner !== pid && s.from <= r && s.to >= p.row)) return null;
        if (at(crossed, b).some((c) => c.owner !== pid && c.row >= p.row && c.row <= r)) return null;
        const over = [], cut = [];
        for (let i = right ? b : b - 1; i !== lane; i += right ? 1 : -1) {
            if ((rails.get(`${i}|${row}`) || pid) !== pid) return null;
            over.push(i);
            cut.push(right ? i + 1 : i);
        }
        // спуск брата с того же рельса — не пересечение, а развилка («гребёнка»)
        if (cut.some((x) => at(spines, x).some((s) => s.from <= r && s.to >= r && !(s.parent === pid && s.from === r)))) return null;
        if (at(spines, end).some((s) => s.from <= row && s.to >= r) || at(crossed, end).some((c) => c.row >= r && c.row <= row)) return null;
        return { through: [], over, cut, end, spine: right ? lane + 1 : lane };
    };
    const fits = (pid, lane, row) => {
        const p = place.get(pid), b = p.spine;
        if (cells.has(`${lane}|${row}`)) return null;
        if (at(spines, b).some((s) => s.owner !== pid && s.from <= row && s.to >= p.row)) return null;
        if (at(crossed, b).some((c) => c.owner !== pid && c.row >= p.row && c.row <= row)) return null;
        const right = lane >= b, through = [], cut = [];
        for (let i = right ? b : b - 1; i !== lane; i += right ? 1 : -1) {
            if (cells.has(`${i}|${row}`)) return null;
            through.push(i);
            cut.push(right ? i + 1 : i);
        }
        if (cut.some((x) => at(spines, x).some((s) => s.from <= row && s.to >= row))) return null;
        return { through, cut, spine: right ? lane + 1 : lane };
    };
    // настрой попытки: насколько дороги дальние дорожки, сколько случайности, что ставить раньше
    const far = rnd() < 0.5 ? 2 : rnd() * 2, noise = 1 + rnd() * 4, heads = rnd() < 0.6 ? 25 : 0;
    // hard: черта с продолжениями тем дальше от ствола родителя, чем ниже её уровень
    const outward = hard && rnd() < 0.7 ? 1 + rnd() * 3 : 0;
    const slope = [1, -0.2, -1][Math.floor(rnd() * 3)];
    // начала цепочек: по сторонам — случайно, на стороне младшая стоит дальше от ствола (её связь
    // проходит раньше, чем начнутся стволы ближних цепочек)
    const planned = new Map();
    if (rnd() < 0.8) {
        const sides = { [-1]: [], [1]: [] };
        for (const id of kids.get(hub)) if (kids.get(id).length) sides[rnd() < 0.5 ? -1 : 1].push(id);
        for (const sd of [-1, 1]) {
            let lane = sd > 0 ? 0 : -1;
            for (const id of sides[sd].sort((a, b) => byId.get(b).level - byId.get(a).level || (a < b ? -1 : 1))) {
                planned.set(id, lane);
                lane += sd * (rnd() < 0.75 ? 1 : 2);
            }
        }
    }
    const ready = new Set(kids.get(hub));
    const weight = new Map(all.map((id) => [id, byId.get(id).level * slope + rnd() * 6 - (kids.get(id).length ? heads : 0) - (planned.has(id) ? 50 - byId.get(id).level + Math.abs(planned.get(id) + 0.5) / -9 : 0)]));
    while (ready.size) {
        const id = [...ready].reduce((a, b) => (weight.get(b) < weight.get(a) ? b : a));
        ready.delete(id);
        const pid = byId.get(id).parentId, b = place.get(pid).spine, lv = byId.get(id).level;
        let pick = null;
        const fixed = planned.get(id);
        for (let lane = hi - width + 1; lane < lo + width; lane++) {
            if (Math.max(hi, lane) - Math.min(lo, lane) + 1 > width) continue;
            if (fixed !== undefined && lane !== fixed) continue;
            for (let sub = 0; sub < MAX_SUB; sub++) {
                const row = rowKey(lv, sub), f = fits(pid, lane, row) || rail(pid, lane, row);
                if (!f) continue;
                const d = lane >= b ? lane - b : b - 1 - lane;
                const c = sub * 3 - (outward && kids.get(id).length ? outward * d * (21 - lv) / 20 : 0) + f.through.length * far + (f.over ? 1 + f.over.length : 0) + (lane < lo || lane > hi ? 0.5 : 0) + rnd() * noise;
                if (!pick || c < pick.c) pick = { c, lane, row, sub, f };
            }
        }
        if (!pick) return null;
        const { lane, row, f } = pick, p = place.get(pid);
        place.set(id, { lane, row, spine: f.spine, rail: f.end });
        cells.add(`${lane}|${row}`);
        for (const i of f.through) cells.add(`${i}|${row}`);
        for (const i of f.over || []) rails.set(`${i}|${row}`, pid);
        const to = f.over ? row - 0.5 : row;
        for (const x of f.cut) push(crossed, x, { owner: pid, row: to });
        push(spines, b, { owner: pid, from: p.row, to });
        if (f.over) push(spines, f.end, { owner: id, parent: pid, from: to, to: row });
        lo = Math.min(lo, lane); hi = Math.max(hi, lane);
        cost += f.through.length * 2 + (f.over ? 4 + f.over.length * 2 : 0) + (p.row < 0 ? 0 : (row - p.row) / 100);
        for (const c of kids.get(id)) ready.add(c);
    }
    place.delete(hub);
    // пустые подстроки убрать; сколько строк нужно каждому уровню
    const subs = new Map();
    for (const p of place.values()) { const lv = Math.floor(p.row / 10); if (!subs.has(lv)) subs.set(lv, new Set()); subs.get(lv).add(p.row % 10); }
    const rows = new Map();
    for (const [lv, set] of subs) {
        const list = [...set].sort((a, b) => a - b);
        rows.set(lv, list.length);
        for (const p of place.values()) if (Math.floor(p.row / 10) === lv) p.row = rowKey(lv, list.indexOf(p.row % 10));
    }
    const count = [...rows.values()].reduce((a, b) => a + b, 0);
    return { place, rows, count, score: count * 100 + cost };
}

/** Убрать точки ломаной, совпавшие с соседними или лежащие с ними на одной прямой. */
function cleanPath(pts) {
    const out = pts.filter((p, i) => i === 0 || p[0] !== pts[i - 1][0] || p[1] !== pts[i - 1][1]);
    return out.filter((p, i) => {
        if (i === 0 || i === out.length - 1) return true;
        const a = out[i - 1], b = out[i + 1];
        return !((a[0] === p[0] && p[0] === b[0]) || (a[1] === p[1] && p[1] === b[1]));
    });
}

// ---------- проверка результата ----------

function segRect(ax, ay, bx, by, x0, y0, x1, y1) {
    let t0 = 0, t1 = 1;
    const dx = bx - ax, dy = by - ay;
    const p = [-dx, dx, -dy, dy], q = [ax - x0, x1 - ax, ay - y0, y1 - ay];
    for (let i = 0; i < 4; i++) {
        if (p[i] === 0) { if (q[i] < 0) return false; continue; }
        const t = q[i] / p[i];
        if (p[i] < 0) { if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; }
    }
    return true;
}

function checkLayout(nodes, edges) {
    const placed = nodes.filter((n) => n.kind === 'feat' || n.kind === 'hub' || n.kind === 'root');
    const size = (n) => G.SIZE[n.kind] || 62;
    let overlaps = 0, captions = 0, crossings = 0;
    for (let i = 0; i < placed.length; i++) {
        for (let j = i + 1; j < placed.length; j++) {
            const a = placed[i], b = placed[j];
            if (Math.hypot(a.x - b.x, a.y - b.y) < (size(a) + size(b)) / 2 + 20) overlaps++;
        }
    }
    // отрезки связей без частей под узлами-концами
    const segs = [];
    for (const e of edges) {
        const pts = e.points;
        for (let k = 0; k + 1 < pts.length; k++) segs.push({ e, a: pts[k], b: pts[k + 1] });
    }
    const rect = (n) => {
        const c = captionBox(n);
        if (n.captionSide === 'right') {
            const left = n.x + size(n) / 2 + G.CAPTION_GAP;
            return [left, n.y - c.h / 2, left + c.w, n.y + c.h / 2];
        }
        const top = n.y + size(n) / 2 + G.CAPTION_GAP;
        return [n.x - c.w / 2, top, n.x + c.w / 2, top + c.h];
    };
    for (const n of placed) {
        if (n.kind === 'root') continue;
        const [x0, y0, x1, y1] = rect(n);
        const hit = segs.some((s) => segRect(s.a[0], s.a[1], s.b[0], s.b[1], x0, y0, x1, y1))
            || placed.some((m) => {
                if (m === n) return false;
                const nx = Math.max(x0, Math.min(m.x, x1)), ny = Math.max(y0, Math.min(m.y, y1));
                if (Math.hypot(m.x - nx, m.y - ny) < size(m) / 2) return true;
                if (m.kind === 'root') return false;
                const [u0, v0, u1, v1] = rect(m);
                return x0 < u1 && u0 < x1 && y0 < v1 && v0 < y1;
            });
        if (hit) { captions++; if (process.env.LAYOUT_DEBUG) console.log('    подпись задета:', n.name); }
    }
    // пересечения: собственные отрезки ломаных разных связей, не делящих концы
    const cross = (p1, p2, p3, p4) => {
        const d = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
        return (d(p3, p4, p1) > 0) !== (d(p3, p4, p2) > 0) && (d(p1, p2, p3) > 0) !== (d(p1, p2, p4) > 0)
            && d(p3, p4, p1) !== 0 && d(p3, p4, p2) !== 0 && d(p1, p2, p3) !== 0 && d(p1, p2, p4) !== 0;
    };
    for (let i = 0; i < segs.length; i++) {
        for (let j = i + 1; j < segs.length; j++) {
            if (segs[i].e === segs[j].e) continue;
            if (cross(segs[i].a, segs[i].b, segs[j].a, segs[j].b)) crossings++;
        }
    }
    return { overlaps, captions, crossings };
}
