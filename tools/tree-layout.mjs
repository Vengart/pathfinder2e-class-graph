// ============================================================
// Раскладка «дерево со стволами» (ветка tree-trunk): половина тем растёт от корня вверх,
// половина — вниз; у каждого уровня черт — одна строка в своей половине дерева.
//
//   ур.4    o   o       o─┐            ← черты одного уровня рядом по горизонтали
//           │ ┌─┘──────────┘  ← «рельс» в просвете над строкой ведёт к дальним колонкам
//   ур.2  o─┤   o─┐
//   ур.1    ├─o   │                    ← у цепочки свой ствол между колонками
//        [Метамагия]  [Бой]  [Связь]   ← темы
//   ────────┴────────┬──────           ← шина
//                 Корень
//
// Колонки (дорожки) считаются от ствола наружу по обе стороны темы. Связи — ломаные
// из горизонталей и вертикалей: вертикали идут по границам между дорожками (мимо узлов
// и подписей), горизонтали — по строке узла (только к соседней дорожке) или по рельсу
// над строкой. Всё детерминированно, без оптимизации. Подписи — под узлами.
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
    RAIL: 40,       // рельс — на столько выше центра узлов строки (между узлами и подписями строки выше)
    HUB_Y: 300,     // строка тем (над корнем)
    BUS_GAP: 110,   // шина под темами
    COL_GAP: 90,    // промежуток между колоннами тем
};
const G = GEOMETRY;

/** Порядок тем поборника слева направо: родственные рядом (другие классы передают свой). */
const THEME_ORDER = ['theme-cause', 'theme-sanct', 'theme-aura', 'theme-combat', 'theme-shield',
    'theme-blessing', 'theme-devotion', 'theme-faith', 'theme-steed'];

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
    const byLevel = (a, b) => byId.get(a).level - byId.get(b).level || byId.get(a).name.localeCompare(byId.get(b).name, 'ru');
    for (const list of kids.values()) list.sort(byLevel);

    const half = G.STEP / 2;
    const setPos = (id, x, y) => { const n = byId.get(id); n.x = Math.round(x); n.y = Math.round(y); };
    const paths = new Map(); // "from>to" → точки ломаной
    const routeInfo = new Map(); // "from>to" → { start, sx, cx, from, to } — для упрощения ломаных (simplifyRoutes)

    // ---------- строки: одна на уровень ----------
    // Дорожки раздаются по общему порядку уровней (row); при расстановке каждая половина дерева
    // (верхняя и нижняя) берёт только свои уровни — без пустых строк, порядок тот же.
    const featLevels = [...new Set(nodes.filter((n) => n.kind === 'feat').map((n) => n.level))].sort((a, b) => a - b);
    const rowOfLevel = new Map(featLevels.map((lv, i) => [lv, i]));
    const row = (id) => rowOfLevel.get(byId.get(id).level);

    // ---------- дорожки ----------
    // Дорожка j стороны s: центр laneX(j); граница b — между дорожками b−1 и b (граница 0 — ствол темы).
    const lane = new Map(), sideOf = new Map(), railRow = new Map(), spineOf = new Map();
    /**
     * Дети одного родителя (темы или черты) раскладываются наружу от его ствола-границы spineB.
     * Цепочки (черты с детьми) — каждая в своём блоке дорожек, ближе к стволу — старшие: горизонталь
     * к младшей цепочке идёт ниже начала их стволов. Рельс цепочки (railRow) — не выше начала стволов
     * более близких цепочек.
     * Черты без детей: «высокие» (их строка не ниже рельса какой-нибудь цепочки) — во внутренние
     * дорожки перед цепочками; «низкие» занимают первую свободную клетку своей строки, в том числе
     * под блоками цепочек: их связь проходит ниже всех стволов, которые она пересекала бы.
     * Возвращает число занятых дорожек.
     */
    function layoutGroup(spineB, children, side, parentRow) {
        const plain = children.filter((c) => !kids.get(c).length);
        const chains = children.filter((c) => kids.get(c).length)
            .sort((x, y) => row(y) - row(x) || byId.get(x).name.localeCompare(byId.get(y).name, 'ru'));
        // рельсы цепочек не зависят от дорожек
        let lowestInner = Infinity;
        for (const c of chains) {
            railRow.set(c, Math.max(Math.min(row(c), lowestInner - 1), parentRow));
            lowestInner = Math.min(lowestInner, row(c));
        }
        const qMin = Math.min(Infinity, ...chains.map((c) => railRow.get(c)));
        const taken = new Set();                       // "дорожка|строка"
        const put = (c, j) => { lane.set(c, j); sideOf.set(c, side); railRow.set(c, row(c)); taken.add(`${j}|${row(c)}`); };
        // высокие черты без детей — внутрь
        const high = plain.filter((c) => row(c) >= qMin);
        const perRow = new Map();
        for (const c of high) { const k = perRow.get(row(c)) || 0; perRow.set(row(c), k + 1); put(c, spineB + k); }
        const inner = Math.max(0, ...perRow.values());
        // блоки цепочек
        let cursor = spineB + inner;
        const blocks = [];   // { from, q } — с дорожки from и выше строки рельса q всё занято цепочкой
        for (const c of chains) {
            lane.set(c, cursor); sideOf.set(c, side); spineOf.set(c, cursor + 1);
            taken.add(`${cursor}|${row(c)}`);
            blocks.push({ from: cursor, q: railRow.get(c) });
            const w = 1 + layoutGroup(cursor + 1, kids.get(c), side, row(c));
            for (let j = cursor; j < cursor + w; j++) for (let r = 0; r < featLevels.length; r++) {
                // клетки блока занимают его потомки — отметим занятые
                for (const d of descendants(c)) if (lane.get(d) === j && row(d) === r) taken.add(`${j}|${r}`);
            }
            cursor += w;
        }
        let width = cursor - spineB;
        // низкие черты без детей — в первую подходящую клетку своей строки
        for (const c of plain.filter((x) => row(x) < qMin)) {
            const r = row(c);
            let j = spineB;
            while (taken.has(`${j}|${r}`) || blocks.some((bl) => bl.from <= j && r >= bl.q)) j++;
            put(c, j);
            width = Math.max(width, j - spineB + 1);
        }
        return width;
    }
    const descCache = new Map();
    function descendants(id) {
        if (!descCache.has(id)) descCache.set(id, kids.get(id).flatMap((c) => [c, ...descendants(c)]));
        return descCache.get(id);
    }

    // колонны тем: цепочки — поочерёдно по сторонам (сначала старшие), черты без детей — туда,
    // где в их строке меньше черт
    const hubs = themeOrder.filter((id) => byId.has(id));
    for (const n of nodes) if (n.kind === 'hub' && !hubs.includes(n.id)) hubs.push(n.id);
    const columns = hubs.map((hub) => {
        const sides = { [-1]: [], [1]: [] };
        const perRow = { [-1]: new Map(), [1]: new Map() };
        const chainCount = { [-1]: 0, [1]: 0 };
        const children = kids.get(hub);
        for (const c of children.filter((x) => kids.get(x).length).sort((a, b) => row(b) - row(a))) {
            const sd = chainCount[1] < chainCount[-1] ? 1 : chainCount[-1] < chainCount[1] ? -1 : (sides[1].length <= sides[-1].length ? 1 : -1);
            sides[sd].push(c); chainCount[sd]++;
        }
        for (const c of children.filter((x) => !kids.get(x).length)) {
            const n1 = perRow[1].get(row(c)) || 0, n2 = perRow[-1].get(row(c)) || 0;
            const sd = n1 !== n2 ? (n1 < n2 ? 1 : -1) : (sides[1].length <= sides[-1].length ? 1 : -1);
            sides[sd].push(c);
            perRow[sd].set(row(c), (perRow[sd].get(row(c)) || 0) + 1);
        }
        const lanes = { [-1]: layoutGroup(0, sides[-1], -1, -1), [1]: layoutGroup(0, sides[1], 1, -1) };
        const reach = (sd) => (lanes[sd] ? half + (lanes[sd] - 1) * G.STEP : 0) + G.CAPTION.feat.maxW / 2;
        return { hub, sides, left: reach(-1), right: reach(1) };
    });

    // ---------- две половины: первые темы растут от корня вверх, остальные — вниз ----------
    // Делим по ширине пополам, сохраняя порядок (родственные темы рядом).
    const colW = (c) => c.left + c.right + G.COL_GAP;
    const total = columns.reduce((sum, c) => sum + colW(c), 0);
    let acc = 0, splitAt = columns.length;
    for (let i = 0; i < columns.length; i++) {
        if (acc + colW(columns[i]) / 2 > total / 2) { splitAt = i; break; }
        acc += colW(columns[i]);
    }
    const halves = [{ cols: columns.slice(0, splitAt), v: -1 }, { cols: columns.slice(splitAt), v: 1 }];

    // ---------- координаты и связи ----------
    setPos('root', 0, 0);
    // строки уровней каждой половины — для линии «Текущий уровень» (meta.grid)
    const gridHalves = [];
    for (const { cols, v } of halves) {
    // строки половины: только её уровни; рельс — между строкой и предыдущей (ближе к корню) или
    // над строкой (дальше от корня) — в любом случае на G.RAIL выше центров узлов, в просвете
    // между узлами и подписями соседней строки
    const ids = new Set();
    const collect = (id) => { ids.add(id); for (const c of kids.get(id)) collect(c); };
    for (const col of cols) for (const sd of [-1, 1]) for (const id of col.sides[sd]) collect(id);
    const halfRows = [...new Set([...ids].map(row))].sort((a, b) => a - b);
    const local = (r) => halfRows.filter((x) => x <= r).length - 1;   // глобальная строка → строка половины
    const hy = v * G.HUB_Y;
    const rowY = (lr) => hy + v * (lr + 1) * G.ROW;
    const railY = (r) => { const lr = local(r); return lr >= 0 ? rowY(lr) - G.RAIL : (hy + rowY(0)) / 2; };
    let cursor = 0;
    for (const col of cols) { col.x = cursor + col.left; cursor = col.x + col.right + G.COL_GAP; }
    const shift = -(cursor - G.COL_GAP) / 2;
    const busY = v * (G.HUB_Y - G.BUS_GAP);
    for (const col of cols) {
        const hx = col.x + shift;
        setPos(col.hub, hx, hy);
        paths.set(`root>${col.hub}`, [[0, 0], [0, busY], [hx, busY], [hx, hy]]);
        const laneX = (sd, j) => hx + sd * (half + j * G.STEP);
        const bX = (sd, b) => hx + sd * b * G.STEP;

        const place = (id) => {
            setPos(id, laneX(sideOf.get(id), lane.get(id)), rowY(local(row(id))));
            for (const c of kids.get(id)) place(c);
        };
        for (const sd of [-1, 1]) for (const id of col.sides[sd]) place(id);

        /** Связь от ствола-границы spineB (начиная с точки start) к черте c. */
        const route = (start, spineB, c) => {
            const sd = sideOf.get(c), n = byId.get(c);
            const sx = bX(sd, spineB), cb = lane.get(c);   // граница у ребёнка со стороны ствола
            const pts = [...start];
            if (cb === spineB) {
                pts.push([sx, n.y], [n.x, n.y]);           // соседняя дорожка — прямо по строке
            } else {
                const ry = railY(railRow.get(c));
                const cx = bX(sd, cb);
                pts.push([sx, ry], [cx, ry], [cx, n.y], [n.x, n.y]);
            }
            // убрать точки, лежащие на одной прямой с соседями
            return pts.filter((p, i) => {
                if (i === 0 || i === pts.length - 1) return true;
                const a = pts[i - 1], b = pts[i + 1];
                return !((a[0] === p[0] && p[0] === b[0]) || (a[1] === p[1] && p[1] === b[1]));
            });
        };
        const info = (key, start, spineB, c) => routeInfo.set(key, {
            start, sx: bX(sideOf.get(c), spineB), cx: bX(sideOf.get(c), lane.get(c)), from: key.split('>')[0], to: c,
        });
        const walk = (pid) => {
            const p = byId.get(pid), spineB = spineOf.get(pid);
            for (const c of kids.get(pid)) {
                const sx = bX(sideOf.get(c), spineB);
                info(`${pid}>${c}`, [[p.x, p.y], [sx, p.y]], spineB, c);
                paths.set(`${pid}>${c}`, route([[p.x, p.y], [sx, p.y]], spineB, c));
                if (kids.get(c).length) walk(c);
            }
        };
        for (const sd of [-1, 1]) {
            for (const id of col.sides[sd]) {
                info(`${col.hub}>${id}`, [[hx, hy]], 0, id);
                paths.set(`${col.hub}>${id}`, route([[hx, hy]], 0, id));
                if (kids.get(id).length) walk(id);
            }
        }
    }
    if (halfRows.length) {
        // линия идёт в просвете за строкой последнего доступного уровня: ниже его подписей
        // (нижняя половина) или между ним и подписями следующей строки (верхняя)
        const nodeH = G.SIZE.feat / 2, capBottom = nodeH + G.CAPTION_GAP + G.CAPTION.feat.lines * G.CAPTION.feat.fs * 1.15;
        const after = v > 0 ? (capBottom + G.ROW - nodeH) / 2 : (capBottom - G.ROW - nodeH) / 2;
        const xs = [...ids].map((id) => byId.get(id).x).concat(cols.map((c) => byId.get(c.hub).x));
        gridHalves.push({
            v, after: Math.round(after), start: Math.round(hy + v * G.ROW / 2),
            minX: Math.min(...xs) - G.STEP / 2, maxX: Math.max(...xs) + G.STEP / 2,
            rows: halfRows.map((r, i) => ({ level: featLevels[r], y: Math.round(rowY(i)) })),
        });
    }
    }

    simplifyRoutes(byId, paths, routeInfo);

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
    if (log) console.log(`  дерево: ${columns.length} тем, ширина ${Math.round(bounds.maxX - bounds.minX)}px, ` +
        `высота ${Math.round(bounds.maxY - bounds.minY)}px; наложений узлов ${stats.overlaps}, ` +
        `задетых подписей ${stats.captions}, пересечений связей ${stats.crossings}`);
    return { stats, bounds, grid: { halves: gridHalves } };
}

// ---------- упрощение ломаных ----------
// Базовая раскладка ведёт связь к дальней дорожке по рельсу над строкой черты — даже когда хватило бы
// одного поворота (прямо по строке) или рельса с другой стороны строки (ближе к стволу, без петли
// «через верх»). Здесь для каждой связи пробуются варианты:
//   • один поворот: по стволу до строки черты и прямо к ней;
//   • рельс выше строки (между узлами и подписями соседней строки) или ниже (под подписями строки);
// и берётся тот, у которого меньше поворотов, затем — короче. Вариант годится, только если он не задевает
// чужие узлы и подписи и не пересекает и не касается чужих связей (общий ствол братьев — можно).

const RAIL_UP = G.RAIL;
const RAIL_DOWN = Math.round((G.SIZE.feat / 2 + G.CAPTION_GAP + G.CAPTION.feat.lines * G.CAPTION.feat.fs * 1.15 + G.ROW - G.SIZE.feat / 2) / 2);

function clean(pts) {
    const out = [];
    for (const p of pts) {
        const q = out[out.length - 1];
        if (q && q[0] === p[0] && q[1] === p[1]) continue;
        out.push(p);
    }
    return out.filter((p, i) => {
        if (i === 0 || i === out.length - 1) return true;
        const a = out[i - 1], b = out[i + 1];
        return !((a[0] === p[0] && p[0] === b[0]) || (a[1] === p[1] && p[1] === b[1]));
    });
}
const pathLen = (pts) => pts.slice(1).reduce((sum, p, i) => sum + Math.abs(p[0] - pts[i][0]) + Math.abs(p[1] - pts[i][1]), 0);

function simplifyRoutes(byId, paths, routeInfo) {
    const placed = [...byId.values()].filter((n) => n.x !== undefined && (n.kind === 'feat' || n.kind === 'hub' || n.kind === 'root'));
    const radius = (n) => (G.SIZE[n.kind] || G.SIZE.feat) / 2 + 6;
    const capRect = (n) => {
        if (n.kind === 'root') return null;
        const c = captionBox(n), r = (G.SIZE[n.kind] || G.SIZE.feat) / 2;
        if (n.kind === 'hub') { const left = n.x + r + G.CAPTION_GAP; return [left - 2, n.y - c.h / 2 - 2, left + c.w + 2, n.y + c.h / 2 + 2]; }
        const top = n.y + r + G.CAPTION_GAP;
        return [n.x - c.w / 2 - 2, top - 2, n.x + c.w / 2 + 2, top + c.h + 2];
    };
    const caps = placed.map(capRect).filter(Boolean);
    const segsOf = (pts) => pts.slice(1).map((b, i) => [pts[i], b]);
    const inCircle = (pt, n) => n && Math.hypot(pt[0] - n.x, pt[1] - n.y) <= radius(n);
    /** Пересечение/касание двух осевых отрезков: точка или null; для наложения на одной прямой — 'overlap'. */
    function meet([a, b], [c, d]) {
        const ah = a[1] === b[1], ch = c[1] === d[1];
        const [ax0, ax1] = [Math.min(a[0], b[0]), Math.max(a[0], b[0])], [ay0, ay1] = [Math.min(a[1], b[1]), Math.max(a[1], b[1])];
        const [cx0, cx1] = [Math.min(c[0], d[0]), Math.max(c[0], d[0])], [cy0, cy1] = [Math.min(c[1], d[1]), Math.max(c[1], d[1])];
        if (ah === ch) {
            if (ah && a[1] === c[1] && Math.min(ax1, cx1) - Math.max(ax0, cx0) > 0) return 'overlap';
            if (!ah && a[0] === c[0] && Math.min(ay1, cy1) - Math.max(ay0, cy0) > 0) return 'overlap';
            if (ah ? a[1] === c[1] : a[0] === c[0]) {   // касание концами на одной прямой
                const touch = [a, b].find((p) => (p[0] === c[0] && p[1] === c[1]) || (p[0] === d[0] && p[1] === d[1]));
                return touch || null;
            }
            return null;
        }
        const [h, v] = ah ? [[a, b], [c, d]] : [[c, d], [a, b]];
        const x = v[0][0], y = h[0][1];
        const hx0 = Math.min(h[0][0], h[1][0]), hx1 = Math.max(h[0][0], h[1][0]);
        const vy0 = Math.min(v[0][1], v[1][1]), vy1 = Math.max(v[0][1], v[1][1]);
        return x >= hx0 && x <= hx1 && y >= vy0 && y <= vy1 ? [x, y] : null;
    }
    function ok(key, pts) {
        const me = routeInfo.get(key), from = byId.get(me.from), to = byId.get(me.to);
        const own = segsOf(pts).slice(me.start.length - 1);   // общий с братьями начальный отрезок уже проверен
        for (const [a, b] of own) {
            for (const n of placed) {
                if (n === from || n === to) continue;
                // расстояние от центра узла до осевого отрезка
                const px = Math.max(Math.min(a[0], b[0]), Math.min(n.x, Math.max(a[0], b[0])));
                const py = Math.max(Math.min(a[1], b[1]), Math.min(n.y, Math.max(a[1], b[1])));
                if (Math.hypot(n.x - px, n.y - py) < radius(n)) return false;
            }
            for (const [x0, y0, x1, y1] of caps) {
                if (Math.max(a[0], b[0]) > x0 && Math.min(a[0], b[0]) < x1 && Math.max(a[1], b[1]) > y0 && Math.min(a[1], b[1]) < y1) return false;
            }
        }
        for (const [k, other] of paths) {
            if (k === key) continue;
            const oi = routeInfo.get(k);
            const sibling = oi && oi.from === me.from;
            const oFrom = byId.get(k.split('>')[0]), oTo = byId.get(k.split('>')[1]);
            for (const s1 of own) for (const s2 of segsOf(other)) {
                const m = meet(s1, s2);
                if (!m) continue;
                if (m === 'overlap') {
                    // братья делят ствол — вертикаль у spine
                    if (sibling && s1[0][0] === me.sx && s1[1][0] === me.sx) continue;
                    return false;
                }
                if (inCircle(m, from) || inCircle(m, to) || inCircle(m, oFrom) || inCircle(m, oTo)) continue;
                if (sibling && m[0] === me.sx) continue;   // ответвление от общего ствола
                return false;
            }
        }
        return true;
    }
    const score = (pts) => pts.length * 1e6 + pathLen(pts);
    for (let pass = 0; pass < 2; pass++) {
        for (const [key, info] of routeInfo) {
            const n = byId.get(info.to);
            const { start, sx, cx } = info;
            const cands = [clean([...start, [sx, n.y], [n.x, n.y]])];
            if (cx !== sx) for (const ry of [n.y - RAIL_UP, n.y + RAIL_DOWN]) cands.push(clean([...start, [sx, ry], [cx, ry], [cx, n.y], [n.x, n.y]]));
            let best = paths.get(key);
            for (const c of cands.sort((p, q) => score(p) - score(q))) {
                if (score(c) >= score(best)) break;
                if (ok(key, c)) { best = c; break; }
            }
            paths.set(key, best);
        }
    }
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
