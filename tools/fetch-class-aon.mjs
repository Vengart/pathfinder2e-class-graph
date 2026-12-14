// ============================================================
// Класс с Archives of Nethys, на английском: воин, монах (без подкласса), магус (подкласс — гибридное учение).
//
//   node tools/fetch-class-aon.mjs fighter          — скачать (с кешем в data/cache/<класс>-aon)
//   node tools/fetch-class-aon.mjs fighter --force  — перекачать
//
// Что качать, задаёт data/<класс>/manual/rules.json → aon: id класса на AoN, дескриптор черт класса
// (trait), особенности класса для описания корня (features) и, если есть, подкласс (subclass: категория
// карточек на AoN и особенность класса с его описанием). Данные — из открытого поискового индекса
// AoN https://elasticsearch.aonprd.com/aon (без ключей), как у волшебника. Берутся версии Remaster:
// если у записи есть remaster_id, это старая (legacy) копия, она пропускается.
// Результат: data/<класс>/source/aon.json и сборка data/<класс>/build/ (через build-class-aon.mjs).
// ============================================================

import { makeSearch, SITE, aonToHtml, splitDoc, idFromUrl, slugify, remasterOnly, featFromDoc } from './aon-common.mjs';
import { writeAonClass } from './build-class-aon.mjs';
import { writeSource, readManual } from './class-build.mjs';

const cls = process.argv.slice(2).find((a) => !a.startsWith('--'));
if (!cls) { console.error('укажите класс: node tools/fetch-class-aon.mjs fighter'); process.exit(1); }
const { aon } = await readManual(cls, 'rules');
const search = makeSearch(`${cls}-aon`);

// ---------- загрузка ----------

const allFeats = await search('feats', {
    size: 500,
    query: { bool: { must: [{ match: { category: 'feat' } }, { match: { trait_raw: aon.trait } }] } },
    _source: { excludes: ['text', 'search_markdown'] },
});
/** Особенности класса, которые показываются в описании корня. */
const FEATURES = aon.features;
const SUB = aon.subclass;
const features = await search('features', {
    size: 100,
    query: { bool: { must: [{ terms: { category: ['class-feature', 'action', 'feat'] } }, { bool: { should: [...FEATURES, ...(SUB ? [SUB.feature] : [])].map((name) => ({ match_phrase: { name } })) } }] } },
    _source: { excludes: ['text', 'search_markdown'] },
});

// старый id черты → id её версии Remaster (критерии иногда ссылаются на старую копию)
const remapId = new Map();
for (const d of allFeats) {
    const r = d.remaster_id?.[0];
    if (r) remapId.set(idFromUrl(d.url), Number(r.replace('feat-', '')));
}

// черта с одинаковым названием может быть дважды (Ultimate Flexibility у воина: Player Core и AP) — оставляем Remaster/обычную
// (а у монаха — Master of Many Styles из Core Rulebook и Player Core): лучше версия Remaster, из Player Core,
// обычная, затем более новая. Критерии, ссылающиеся на отброшенную копию, переводятся на оставленную.
const byName = new Map();
const score = (x) => (x.legacy_id?.length ? 4 : 0) + (/^Player Core/.test(x.primary_source || '') ? 2 : 0) + (x.rarity === 'common' ? 1 : 0);
for (const d of remasterOnly(allFeats)) {
    const prev = byName.get(d.name);
    if (!prev || score(d) > score(prev) || (score(d) === score(prev) && (d.release_date || '') > (prev.release_date || ''))) byName.set(d.name, d);
}
for (const d of remasterOnly(allFeats)) {
    const kept = byName.get(d.name);
    if (kept !== d) remapId.set(idFromUrl(d.url), idFromUrl(kept.url));
}
const feats = [...byName.values()].map((d) => featFromDoc(d, remapId)).sort((a, b) => a.level - b.level || a.name.localeCompare(b.name));

// страница класса — для особенностей, которых нет в индексе отдельным документом (Sanctification у жреца)
const classDoc = (await search('class', {
    size: 5, query: { bool: { must: [{ match: { category: 'class' } }, { match: { name: aon.className } }] } },
    _source: { excludes: ['text', 'search_markdown'] },
})).find((d) => d.url === `/Classes.aspx?ID=${aon.classId}`);

/** Особенность класса: версия Remaster; у воина особенности бывают и класса, и действием, и общей чертой. */
const feature = (name) => {
    const list = remasterOnly(features).filter((x) => x.name === name);
    const d = list.find((x) => x.category === 'class-feature' && new RegExp(aon.trait, 'i').test(x.markdown || '')) || list[0];
    if (!d) {
        // раздел страницы класса: от <title level="3">Name</title> до следующего заголовка
        const m = (classDoc?.markdown || '').match(new RegExp(`<title level="3"[^>]*>${name}</title>([\\s\\S]*?)(?=<title |$)`));
        if (m) return { name, url: `${SITE}/Classes.aspx?ID=${aon.classId}`, html: aonToHtml(m[1].trim()) };
        console.warn(`! нет «${name}»`);
        return null;
    }
    const html = aonToHtml(splitDoc(d.markdown).body || d.markdown)
        .replace(/^<p><b>Source<\/b>[\s\S]*?<\/p>/, '');
    return { name, url: SITE + d.url, html };
};

// --- подкласс: карточки категории SUB.category; у одной карточки бывает старая и новая версия
// (Inexorable Iron из Secrets of Magic и Impossible Magic) — берём более новую ---
const categoryOptions = async (category) => {
    const cards = await search(category, { size: 200, query: { match: { category } }, _source: { excludes: ['text', 'search_markdown'] } });
    const best = new Map();
    for (const d of remasterOnly(cards)) {
        const prev = best.get(d.name);
        if (!prev || (d.release_date || '') > (prev.release_date || '')) best.set(d.name, d);
    }
    return [...best.values()].map((d) => ({
        slug: slugify(d.name), name: d.name, url: SITE + d.url, source: d.primary_source || '', rarity: d.rarity || 'common',
        ...(d.tactic_type || d.type ? { type: d.tactic_type || d.type } : {}),
        ...(d.level > 1 ? { level: d.level } : {}),
        html: aonToHtml(splitDoc(d.markdown).body || d.markdown).replace(/^<p><b>Source<\/b>[\s\S]*?<\/p>/, ''),
    })).sort((a, b) => a.name.localeCompare(b.name));
};
let subclass = null;
if (SUB) subclass = { feature: feature(SUB.feature), options: await categoryOptions(SUB.category) };
// карточки второй группы из своей категории AoN (подсознание психика, инструменты тауматурга)
const cardSets = {};
for (const c of (aon.cards || []).filter((x) => x.category)) cardSets[c.group] = await categoryOptions(c.category);

// черты других классов, которые перечисляются на карточках (cards[].options[].feats): название, ссылка, кратко
const linkNames = [...new Set((aon.cards || []).flatMap((c) => (c.options || []).flatMap((o) => o.feats || [])))];
let linked = [];
if (linkNames.length) {
    const docs = await search('linked', {
        size: 200, query: { bool: { must: [{ match: { category: 'feat' } }, { terms: { 'name.keyword': linkNames } }] } },
        _source: ['name', 'url', 'summary', 'release_date', 'remaster_id', 'legacy_id'],
    });
    linked = linkNames.map((name) => {
        const d = remasterOnly(docs).filter((x) => x.name === name).sort((a, b) => (b.release_date || '').localeCompare(a.release_date || ''))[0];
        if (!d) { console.warn(`! нет черты «${name}»`); return null; }
        return { name, url: SITE + d.url, summary: d.summary || '' };
    }).filter(Boolean);
}

const raw = {
    fetchedAt: new Date().toISOString(),
    source: `${SITE}/Classes.aspx?ID=${aon.classId}`,
    sourceName: 'Archives of Nethys',
    feats,
    features: FEATURES.map(feature).filter(Boolean),
    ...(subclass ? { subclass } : {}),
    ...(linked.length ? { linked } : {}),
    ...(Object.keys(cardSets).length ? { cardSets } : {}),
};
console.log(`черт ${feats.length}, особенностей класса ${raw.features.length}/${FEATURES.length}${subclass ? `, карточек подкласса ${subclass.options.length}` : ''}`);
await writeSource(cls, 'aon', raw);
await writeAonClass(cls, raw, `tools/fetch-class-aon.mjs ${cls}`);
