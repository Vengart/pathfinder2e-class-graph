// ============================================================
// Тексты перевода Дока и Юры (pf2e.ru) из Foundry VTT: data/<класс>/source/doc-foundry.json.
//
// Файл выгружается из мира Foundry (модуль перевода через Babele) во встроенном браузере: черты класса
// из компендиума pf2e.feats-srd как есть — название, английский оригинал (flags.babele.originalName),
// критерии, описание с разметкой Foundry. Подписи ссылок без текста (links) и бросков урона (rolls)
// берутся там же. Здесь разметка Foundry превращается в HTML сайта; сами ничего не переводим.
// ============================================================

/** Поля карточки, которые в переводе записаны абзацами перед чертой <hr>. */
const FIELD_KEYS = new Set(['Частота', 'Требования', 'Триггер', 'Доступ', 'Стоимость']);

const GLYPH = { 'Action 1': '1', 'Action 2': '2', 'Action 3': '3', 'Free Action': '4', Reaction: '5', 1: '1', 2: '2', 3: '3', A: '1', D: '2', T: '3', F: '4', R: '5' };

/**
 * Ключ для сравнения названий Foundry и AoN: без регистра, кавычек, знаков и приписки класса в скобках
 * («Soulsight (Bard)» = «Soulsight», «Warpriest’s Armor» = «Warpriest's Armor», «God's» = «Gods'»).
 */
export const nameKey = (s) => s.toLowerCase().replace(/\s*\([^)]*\)\s*$/, '').replace(/[^a-zа-яё0-9]/g, '');

/** Разметка Foundry (@UUID, @Check, @Glyph…) → HTML сайта. */
export function foundryHtml(text, { links = {}, rolls = {} } = {}) {
    if (!text) return '';
    let s = text
        // значки действий
        .replace(/@Glyph\[([^\]]+)\]/g, (_, g) => (GLYPH[g] ? `<span class="action-icon">${GLYPH[g]}</span>` : ''))
        .replace(/<span class="action-glyph">([^<]*)<\/span>/g, (_, g) => (GLYPH[g] ? `<span class="action-icon">${GLYPH[g]}</span>` : ''))
        // ссылки на документы: с подписью — подпись, без — название документа из Foundry
        .replace(/@UUID\[([^\]]+)\]\{([^}]*)\}/g, (_, u, label) => `<i>${label}</i>`)
        .replace(/@UUID\[([^\]]+)\]/g, (_, u) => (links[u] ? `<i>${links[u]}</i>` : ''));
    // прочие обогащения (@Check, @Damage, @Template, @Trait, @Condition…): подпись, иначе — как в Foundry
    s = s.replace(/@([A-Za-z]+)\[((?:[^[\]]|\[[^[\]]*\])*)\](\{([^}]*)\})?/g, (m, kind, body, _l, label) => {
        if (label !== undefined) return label;
        if (rolls[m] !== undefined) return rolls[m];
        return ''; // бросок от уровня персонажа и т. п. — в тексте он уже описан словами
    });
    s = s
        .replace(/\[\[\/[a-z]+ ([^\]#]*?)(?:\s*#[^\]]*)?\]\](\{([^}]*)\})?/g, (_, formula, _l, label) => label ?? formula.trim())
        .replace(/\s*\(\s*\)/g, '') // «(@Damage[…])» без подписи
        .replace(/<hr\s*\/>/g, '<hr>')
        // подзаголовки внутри описания — жирным абзацем, как у pf2.ru; внешние ссылки — просто текстом
        .replace(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/g, '<p><strong>$1</strong></p>')
        .replace(/<a\s+href=[^>]*>([\s\S]*?)<\/a>/g, '$1');
    return s.trim();
}

/**
 * Описание черты → { fields, html }: абзацы «<strong>Частота:</strong> …» перед первой чертой <hr>
 * (так в переводе записаны частота, требования и триггер) уходят в поля карточки, как у AoN.
 */
export function splitFields(html) {
    const hr = html.indexOf('<hr>');
    if (hr < 0) return { fields: {}, html };
    const head = html.slice(0, hr);
    const paras = [...head.matchAll(/<p>\s*<strong>([^<:]+):?<\/strong>:?\s*([\s\S]*?)<\/p>/g)];
    const rest = head.replace(/<p>\s*<strong>[^<:]+:?<\/strong>:?\s*[\s\S]*?<\/p>/g, '').trim();
    if (!paras.length || rest || paras.some((m) => !FIELD_KEYS.has(m[1].trim()))) return { fields: {}, html };
    const fields = Object.fromEntries(paras.map((m) => [m[1].trim(), m[2].trim().replace(/\.$/, '')]));
    return { fields, html: html.slice(hr + 4).trim() };
}

/**
 * Черты перевода из doc-foundry.json — по ключу названия (nameKey). Черты без перевода (название совпадает
 * с оригиналом) не берутся — для них остаётся оригинал AoN с пометкой.
 */
export function foundryFeats(src) {
    const out = {};
    for (const f of src.feats) {
        if (!f.nameEn || f.name === f.nameEn) continue;
        const { fields, html } = splitFields(foundryHtml(f.description, src));
        for (const [k, v] of [['Триггер', f.trigger], ['Требования', f.requirements]]) {
            if (v && !fields[k]) fields[k] = foundryHtml(v, src);
        }
        const entry = {
            name: f.name,
            html,
            prereqText: foundryHtml(f.prerequisites.join('; '), src).replace(/<[^>]*>/g, ''),
            prereqHtml: '',
            fields,
        };
        out[nameKey(f.nameEn)] ??= entry;
    }
    return out;
}

/**
 * Особенности класса и карточки подкласса из doc-foundry.json (features / options: английское название →
 * { name, description }) → { <nameKey названия>: { name, html } }.
 */
export function foundryCards(src, key) {
    const out = {};
    for (const [en, f] of Object.entries(src[key] || {})) {
        if (!f.name || f.name === en) continue;
        out[nameKey(en)] = { name: f.name, html: foundryHtml(f.description, src) };
    }
    return out;
}
