// ============================================================
// Общие функции загрузки и разбора страниц pf2.ru
// (используются загрузчиками классов: fetch-pf2.mjs; волшебник берёт с AoN — fetch-wizard-aon.mjs).
// ============================================================

import fs from 'node:fs/promises';
import path from 'node:path';
import dns from 'node:dns';
import https from 'node:https';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const DATA_DIR = path.join(ROOT, 'data');
export const BASE = 'https://pf2.ru';
const DELAY_MS = 3000; // pf2.ru ограничивает частоту запросов (429 с Retry-After)
export const FORCE = process.argv.includes('--force');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Только IPv4: через некоторые VPN системный DNS отдаёт для pf2.ru лишь IPv6-адрес, а IPv6 не работает.
// Если IPv4-адреса у системного DNS нет — спрашиваем публичные DNS.
const publicDns = new dns.promises.Resolver();
publicDns.setServers(['1.1.1.1', '8.8.8.8']);
function lookupV4(host, opts, cb) {
    dns.lookup(host, { family: 4 }, async (err, address) => {
        if (!err) return opts.all ? cb(null, [{ address, family: 4 }]) : cb(null, address, 4);
        try {
            const [ip] = await publicDns.resolve4(host);
            opts.all ? cb(null, [{ address: ip, family: 4 }]) : cb(null, ip, 4);
        } catch { cb(err); }
    });
}

/** GET по IPv4 (с переходом по редиректам): { status, text }. */
function request(url, redirects = 5) {
    return new Promise((resolve, reject) => {
        const req = https.get(url, { lookup: lookupV4, timeout: 30000, headers: { 'User-Agent': 'Mozilla/5.0 (feat-tree fetcher)' } }, (res) => {
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && redirects > 0) {
                res.resume();
                resolve(request(new URL(res.headers.location, url).href, redirects - 1));
                return;
            }
            const chunks = [];
            res.on('data', (c) => chunks.push(c));
            res.on('end', () => resolve({ status: res.statusCode, ok: res.statusCode < 300, retryAfter: Number(res.headers['retry-after']) || 0, text: Buffer.concat(chunks).toString('utf8') }));
            res.on('error', reject);
        });
        req.on('timeout', () => req.destroy(new Error(`таймаут ${url}`)));
        req.on('error', reject);
    });
}

/** GET с кешем на диске (cacheFile — полный путь или null) и повтором при 429/5xx. */
export async function get(url, cacheFile) {
    if (cacheFile && !FORCE) {
        try { return await fs.readFile(cacheFile, 'utf8'); } catch { /* нет в кеше */ }
    }
    for (let attempt = 0; attempt < 20; attempt++) {
        let res;
        try { res = await request(url); } catch (e) {
            // обрыв соединения, таймаут — повторяем через паузу
            process.stdout.write(` [${e.code || e.message}, повтор через 10 с] `);
            await sleep(10000);
            continue;
        }
        if (res.ok) {
            const text = res.text;
            if (cacheFile) {
                await fs.mkdir(path.dirname(cacheFile), { recursive: true });
                await fs.writeFile(cacheFile, text, 'utf8');
            }
            await sleep(DELAY_MS);
            return text;
        }
        if (![425, 429, 502, 503].includes(res.status)) throw new Error(`${res.status} ${url}`);
        // 429: сайт просит подождать (Retry-After, обычно 30 с)
        const wait = (res.retryAfter || 30) * 1000 + 1000;
        if (res.status === 429) process.stdout.write(` [лимит запросов, жду ${Math.round(wait / 1000)} с] `);
        await sleep(wait);
    }
    throw new Error(`Не удалось скачать ${url}`);
}

export const decodeAttr = (s) => s
    .replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>').replace(/&amp;/g, '&');

/** JSON-таблицы <pf2-table items='…'> со страницы класса. */
export function readTables(html) {
    return [...html.matchAll(/<pf2-table[^>]*?items='([^']*)'/g)].map((m) => JSON.parse(decodeAttr(m[1]))).flat();
}

// ---------- очистка HTML описаний ----------

export function cleanHtml(html) {
    return html
        .replace(/<script[\s\S]*?<\/script>/gi, '')
        .replace(/<style[\s\S]*?<\/style>/gi, '')
        // «ромбики» раскрытия на сайте нам не нужны
        .replace(/<span class="rhombus"[^>]*><\/span>/g, '')
        .replace(/<span class="rhombus-wrap">\s*([\s\S]*?)<\/span>/g, '$1')
        .replace(/\s(on\w+|itemID|itemType|itemId|data-quicklink-bound|style)="[^"]*"/g, '')
        .replace(/\s(on\w+|itemID|itemType)=\S+/g, '')
        // относительные ссылки → абсолютные на pf2.ru
        .replace(/href="\/(?!\/)/g, `href="${BASE}/`)
        .replace(/­/g, '') // мягкие переносы из вёрстки книги
        .replace(/[ \t]+\n/g, '\n')
        .replace(/\n{2,}/g, '\n')
        .trim();
}

export const stripTags = (html) => cleanHtml(html).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

/** Разбирает вьюбокс: шапку («Источник», «Критерии»…) и тело описания. */
export function parseViewbox(html) {
    const m = html.match(/<div class="item-box-in"[^>]*>([\s\S]*?)<\/div>\s*(?:<\/div>|<script|$)/);
    let inner = m ? m[1] : '';
    inner = inner.replace(/<script[\s\S]*$/i, '');
    const hr = inner.indexOf('<hr>');
    const head = hr >= 0 ? inner.slice(0, hr) : '';
    const body = hr >= 0 ? inner.slice(hr + 4) : inner;
    const fields = {};
    for (const line of head.split(/<br>|\n/)) {
        const f = line.match(/<b>([^<:]+):<\/b>\s*([\s\S]*)/);
        if (f) fields[f[1].trim()] = cleanHtml(f[2]).replace(/\.\s*$/, '');
    }
    // вложенные действия (ответное действие призвания и т.п.)
    const nested = [...html.matchAll(/const itemBoxId = '(\w+)-(\d+)-ru-item-box'/g)]
        .map((x) => ({ type: x[1], id: x[2] }));
    return { fields, html: cleanHtml(body), nested };
}

export function parseTraits(traitsHtml = '') {
    const traits = [...traitsHtml.matchAll(/href="\/traits\/([^"]+)"[^>]*>([^<]+)</g)]
        .map((m) => ({ slug: m[1], name: m[2].trim() }));
    let rarity = 'common';
    if (/trait-uncommon/.test(traitsHtml)) rarity = 'uncommon';
    if (/trait-rare/.test(traitsHtml)) rarity = 'rare';
    if (/trait-unique/.test(traitsHtml)) rarity = 'unique';
    return { traits: traits.filter((t) => !['uncommon', 'rare', 'unique'].includes(t.slug)), rarity };
}

export function parseActions(actionsHtml = '') {
    return [...actionsHtml.matchAll(/action-icon">([^<]+)</g)].map((m) => m[1]).join('/') || null;
}

export function parsePrereqLinks(html = '') {
    return [...html.matchAll(/data-key="(\w+)\/(\d+)"/g)].map((m) => ({ type: m[1], id: Number(m[2]) }));
}

/** Вырезает раздел страницы details между якорем id и следующим якорем. */
export function sliceSection(html, anchorId) {
    const start = html.indexOf(`id="${anchorId}"`);
    if (start < 0) return '';
    const after = html.indexOf('class="anchor--link"', start + 10);
    let chunk = html.slice(start, after > 0 ? after : undefined);
    chunk = chunk.replace(/^[^>]*>\s*(<\/a>)?/, '').replace(/<a[^>]*$/, '');
    chunk = chunk.replace(/<h[23][^>]*>[\s\S]*?<\/h[23]>/, '');
    return chunk;
}

/** Делит раздел вида «<b>Название:</b> текст<br>» на пункты. */
export function splitBoldItems(sectionHtml) {
    const out = {};
    const re = /<b>([^<]+?):<\/b>([\s\S]*?)(?=<br>\s*<b>|<b>[^<]+?:<\/b>|$)/g;
    let m;
    while ((m = re.exec(sectionHtml))) out[m[1].trim()] = cleanHtml(m[2]).replace(/^(<br>\s*)+|(<br>\s*)+$/g, '');
    return out;
}

/** Строка таблицы черт → объект черты (с телом из вьюбокса). */
export function featFromRow(r, vb) {
    const { traits, rarity } = parseTraits(r.traits);
    return {
        id: r.id,
        name: r.rus_name || r.name,
        nameEn: r.name,
        url: BASE + encodeURI(r.item_url),
        level: r.level_sort,
        actions: parseActions(r.actions),
        traits,
        rarity,
        legacy: !!r.is_legacy,
        source: r.source,
        prerequisitesHtml: r.prerequisites === '-' ? '' : cleanHtml(r.prerequisites),
        prerequisitesText: r.prerequisites === '-' ? '' : stripTags(r.prerequisites),
        prereqLinks: parsePrereqLinks(r.prerequisites),
        fields: vb.fields,
        html: vb.html,
    };
}

/** Уровни, на которых класс получает классовую черту (по таблице развития класса). */
export function classFeatLevels(detailsHtml, anchor) {
    const rows = [...detailsHtml.matchAll(/<tr>\s*<td>\s*(\d+)\s*<\/td>\s*<td>([\s\S]*?)<\/td>/g)];
    return [...new Set(rows.filter((m) => m[2].includes(`#${anchor}`)).map((m) => Number(m[1])))].sort((a, b) => a - b);
}

/** Позиция после </div>, закрывающего div, внутри которого стоит позиция from (сразу после открывающего тега). */
export function closingDiv(html, from) {
    const re = /<div\b|<\/div>/g;
    re.lastIndex = from;
    let depth = 1, m;
    while ((m = re.exec(html))) {
        depth += m[0] === '<div' ? 1 : -1;
        if (depth === 0) return m.index + m[0].length;
    }
    return html.length;
}

/** Карточки-подклассы со вкладок класса (школы магии, диссертации…): id-якоря → название, ссылка, тело. */
export function parseItemCards(html, anchorPrefix) {
    const out = [];
    const re = new RegExp(`<a id="(${anchorPrefix}-[^"]+)"\\s+class="anchor"><\\/a>\\s*<div class="item-output item-output--card[^"]*"[^>]*>`, 'g');
    let m;
    while ((m = re.exec(html))) {
        const start = m.index + m[0].length;
        // карточка — до парного </div> (внутри бывают свои заголовки; за последней на странице идёт подвал)
        const block = html.slice(start, closingDiv(html, start));
        const head = block.match(/class="header-link[^"]*"\s+href="([^"]+)">\s*([^<]+?)\s*<\/a>/);
        const body = (block.match(/<div class="item-output--body[^"]*">([\s\S]*)<\/div>\s*<\/div>/) || [])[1] || '';
        out.push({
            slug: m[1].slice(anchorPrefix.length + 1),
            name: head ? head[2] : m[1],
            url: head ? encodeURI(head[1]) : null,
            html: cleanHtml(body).replace(/^<b>Источник:<\/b>[\s\S]*?<br>\s*/, ''),
            links: parsePrereqLinks(body),
        });
    }
    return out;
}
