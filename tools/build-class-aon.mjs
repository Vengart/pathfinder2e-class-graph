// ============================================================
// Граф черт класса с AoN (воин, монах, магус…) из data/<класс>/source/aon.json
// (Archives of Nethys, tools/fetch-class-aon.mjs).
//
//   node tools/build-class-aon.mjs fighter   — пересобрать data/fighter/build/ без скачивания
//
// Ручные данные — в data/<класс>/manual/:
//   rules.json   aon (id класса на AoN, дескриптор черт, особенности для описания корня, подкласс), темы и тема
//                по названию черты, исправления критериев (overrides), критерии-текст, которые означают
//                черту дерева (prereqAlias), «пассивные» критерии (passivePrereq — есть у каждого
//                персонажа класса или не отслеживаются)
//   images.json  иконки узлов и черт; черта без своей иконки получает иконку темы
//   labels.json  подписи узлов, которых нет на сайтах (корень и темы), и пометки (notes)
// Переводы: оригинал AoN; pf2.ru и Док и Юра — только у черт, которые есть в переводе у другого
// собранного класса (id черт AoN общие: Shield Warden у поборника и воина и т. п.). Тексты берутся
// из data/<другой класс>/build/text-*.js, поэтому тот класс надо собрать раньше. Остальное — оригинал AoN с пометкой.
// ============================================================

import { computeTreeLayout, GEOMETRY } from './tree-layout.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import { readSource, readManual, writeBuild, isMain, classDir, ROOT } from './class-build.mjs';
import { slugify, classArchetypeOf } from './aon-common.mjs';
import { foundryFeats, foundryCards, nameKey } from './foundry-text.mjs';

/** Граф класса cls из скачанных данных raw. */
export async function buildAonClassGraph(cls, raw) {
    const rules = await readManual(cls, 'rules');
    const images = await readManual(cls, 'images');
    const labels = await readManual(cls, 'labels');
    const LA = labels.texts.aon;
    const SLUG = rules.aon.trait.toLowerCase();

    const MAX_LEVEL = rules.class.maxLevel;
    const THEMES = rules.themes.map((id) => ({ id, name: LA[id].name, html: LA[id].html, image: images.nodes[id] }));
    const THEME_BY_NAME = rules.themeByName;
    const FEAT_IMAGES = images.feats;
    const THEME_IMAGE = Object.fromEntries(THEMES.map((t) => [t.id, t.image]));
    const PASSIVE_PREREQ = rules.passivePrereq.map((re) => new RegExp(re, 'i'));
    const OUTSIDE_FEATS = new Set(rules.outsideFeats);
    const EXCLUDE_FEATS = new Set(rules.excludeFeats || []);
    const OVERRIDES = rules.overrides;
    /** Критерий-текст (без ссылки) → название черты дерева: «Qi Spells», «ki spells» → Qi Spells. */
    const ALIAS = new Map(Object.entries(rules.prereqAlias || {}).map(([k, v]) => [k.toLowerCase(), v]));

    const nodes = [];
    const warnings = [];
    const add = (n) => { nodes.push({ image: images.nodes[n.id] || null, ...n }); return n; };

    const CHOICES = rules.aon.choices || [];
    const CARDS = rules.aon.cards || [];
    const choiceFeature = new Set([...CHOICES, ...CARDS].map((c) => c.feature));
    add({
        id: 'root', kind: 'root', name: LA.root.name, nameEn: rules.aon.className, level: 0, image: images.nodes.root,
        url: raw.source,
        html: LA.root.html + raw.features.filter((f) => !choiceFeature.has(f.name))
            .map((f) => `<hr><h4 class="sub-ability"><a href="${f.url}">${f.name}</a></h4>${f.html}`).join(''),
    });
    // --- Подкласс (у магуса — гибридное учение): группа и карточки выбора. Черта, в критериях которой есть
    // «<название карточки><prereqSuffix>» (inexorable iron hybrid study), требует эту карточку ---
    const SUB = rules.aon.subclass;
    const options = [];
    /** Английское название черты → id карточек, которые дают её бесплатно (орден зверя → Animal Companion). */
    const grantors = new Map();
    const addGrant = (featName, optId) => grantors.set(featName, [...(grantors.get(featName) || []), optId]);
    if (SUB && raw.subclass) {
        add({ id: SUB.group, kind: 'group', level: 0, html: raw.subclass.feature?.html || '', url: raw.subclass.feature?.url, ...LA[SUB.group] });
        for (const o of raw.subclass.options) {
            const id = `${SUB.prefix}-${o.slug}`;
            const grant = SUB.grants?.[o.name];
            let html = o.html;
            if (grant) {
                addGrant(grant, id);
                // у карточек Player Core на AoN блок «Druid Feat» не попадает в индекс — дописываем из rules
                const featUrl = raw.feats.find((f) => f.nameEn === grant)?.url;
                if (!html.includes(grant)) html += `<p><strong>${SUB.grantLabel || 'Feat'}</strong> ${featUrl ? `<a href="${featUrl}">${grant}</a>` : grant}</p>`;
            }
            // традиция карточки — из строки «<traditionLabel> <ссылка>» её описания (Spell List покровителя ведьмы)
            // anyTradition: традиция карточки выбирается позже (Draconic — по типу дракона) и подходит под любую
            const tradition = SUB.anyTradition?.includes(o.name) ? 'any' : SUB.traditionLabel
                && html.match(new RegExp(`(?:${SUB.traditionLabel})</b>\\s*(?:<a [^>]*>)?(arcane|divine|occult|primal)`, 'i'))?.[1].toLowerCase();
            if (SUB.traditionLabel && !tradition) warnings.push(`${o.name}: традиция («${SUB.traditionLabel}») не найдена`);
            // вариант классового архетипа (Avenger у плута, Bloodrager у варвара) — в сайдбаре после черты
            const archetype = classArchetypeOf(o.html);
            options.push(add({ id, kind: 'option', group: SUB.group, name: o.name, nameEn: o.name, level: 1,
                url: o.url, html, source: o.source, rarity: o.rarity, requires: [], ...(tradition ? { tradition } : {}),
                ...(archetype ? { archetype } : {}) }));
        }
    }
    /** Карточка-вариант считается и другой карточкой (орден культивации — орденом листа). */
    const countsAs = new Map();
    for (const [main, alts] of Object.entries(SUB?.countsAs || {})) {
        countsAs.set(`${SUB.prefix}-${slugify(main)}`, alts.map((a) => `${SUB.prefix}-${slugify(a)}`));
    }
    // --- Выбор черты особенностью класса (Voice of Nature: Animal Empathy или Plant Empathy). Карточка
    // выбора даёт эту черту бесплатно; другую можно взять обычной ячейкой ---
    for (const c of CHOICES) {
        const feature = raw.features.find((f) => f.name === c.feature);
        add({ id: c.group, kind: 'group', level: 0, html: feature?.html || '', url: feature?.url, ...LA[c.group] });
        for (const name of c.feats) {
            const f = raw.feats.find((x) => x.nameEn === name);
            if (!f) { warnings.push(`${c.feature}: черта «${name}» не найдена`); continue; }
            const id = `${c.prefix}-${slugify(name)}`;
            addGrant(name, id);
            add({ id, kind: 'option', group: c.group, name: f.name, nameEn: f.nameEn, level: f.level, url: f.url,
                html: f.html, source: f.source, rarity: f.rarity, image: FEAT_IMAGES[f.nameEn] || null, requires: [] });
        }
    }
    // --- Прочие выборы 1 уровня, описанные одной особенностью класса (у клерика — божественный источник,
    // освящение). Карточки заданы в rules; черта, у которой часть критериев подходит под match карточки,
    // требует её (несколько карточек одной группы в одной части — «или») ---
    const cardMatch = [];
    // Карточки, доступные только при другом выборе (традиция Eldritch Trickster — при этом рэкете): requires,
    // описание группы — из этой карточки (featureFrom), на карточке — список черт с AoN (feats → raw.linked)
    for (const c of CARDS) {
        const from = c.featureFrom && nodes.find((n) => n.id === c.featureFrom);
        const feature = from ? { html: from.html, url: from.url } : raw.features.find((f) => f.name === c.feature);
        if (!feature) warnings.push(`${c.feature || c.featureFrom}: описание группы не найдено`);
        add({ id: c.group, kind: 'group', level: 0, html: feature?.html || '', url: feature?.url, ...LA[c.group] });
        if (c.category) {
            // type: только карточки этого типа (эпитеты экземпляра: Root, Dominion, Sovereignty)
            const set = (raw.cardSets?.[c.group] || []).filter((o) => !c.type || o.type === c.type);
            if (!set.length) warnings.push(`${c.group}: карточек категории «${c.category}» нет — запустите fetch-class-aon.mjs`);
            for (const o of set) {
                // levelByType: уровень карточки по её типу (тактики командира: Expert — 7, Master — 15, Legendary — 19); иначе — уровень с AoN (руны)
                const archetype = classArchetypeOf(o.html);
                add({ id: `${c.prefix}-${o.slug}`, kind: 'option', group: c.group, name: o.name, nameEn: o.name, level: c.levelByType?.[o.type] || o.level || 1,
                    url: o.url, html: o.html, source: o.source, rarity: o.rarity, requires: [], ...(archetype ? { archetype } : {}),
                    // tier: тип карточки (тактики: Mobility, Offensive, Expert…) — подзаголовки списка в сайдбаре
                    ...(c.levelByType && o.type ? { tier: o.type } : {}) });
            }
            continue;
        }
        for (const o of c.options) {
            const list = (o.feats || []).map((name) => {
                const l = (raw.linked || []).find((x) => x.name === name);
                if (!l) { warnings.push(`${o.name}: черта «${name}» не скачана`); return ''; }
                return `<li><a href="${l.url}">${l.name}</a>${l.summary ? ` — ${l.summary}` : ''}</li>`;
            }).join('');
            add({ id: o.id, kind: 'option', group: c.group, name: o.name, nameEn: o.name, level: 1, url: feature?.url,
                html: list ? `<ul>${list}</ul>` : feature?.html || '', requires: o.requires ? [o.requires] : [],
                ...(o.sanct ? { sanct: o.sanct } : {}) });
            if (o.match) cardMatch.push({ id: o.id, group: c.group, re: new RegExp(o.match, 'i') });
        }
    }
    for (const th of THEMES) add({ id: th.id, kind: 'hub', name: th.name, level: 0, image: th.image, html: th.html, requires: [] });

    // --- Черты ---
    const feats = raw.feats.filter((f) => f.level <= MAX_LEVEL && !EXCLUDE_FEATS.has(f.nameEn));
    const featIds = new Set(feats.map((f) => f.id));
    const idByName = new Map(feats.map((f) => [f.nameEn, `feat-${f.id}`]));
    const noImage = [];
    for (const f of feats) {
        let requires = [];
        let forbids = [];
        let levelWith = null;
        for (const l of f.prereqLinks) {
            if (l.type !== 'feat') continue;
            if (featIds.has(l.id)) requires.push([`feat-${l.id}`]);
            else if (!OUTSIDE_FEATS.has(l.name)) warnings.push(`${f.name}: черта «${l.name}» (${l.id}) не найдена`);
        }
        // критерии-текст, совпадающие с названием черты дерева (или с prereqAlias)
        const textParts = (f.prerequisitesText || '').split(/;\s*/).map((p) => p.trim().replace(/^[_*]+|[_*]+$/g, '')).filter(Boolean);
        for (const p of textParts) {
            const target = ALIAS.get(p.toLowerCase()) || feats.find((x) => x.nameEn.toLowerCase() === p.toLowerCase())?.nameEn;
            const id = target && idByName.get(target);
            if (id && !requires.some((c) => c.includes(id))) requires.push([id]);
        }
        // «Reach Spell or Widen Spell»: черты-критерии из одной части с «or» — одно условие «или», а не два
        const nameOf = (id) => feats.find((x) => `feat-${x.id}` === id)?.nameEn.toLowerCase();
        for (const p of textParts.map((x) => x.toLowerCase()).filter((x) => /\bor\b/.test(x))) {
            const alts = requires.filter((c) => c.length === 1 && nameOf(c[0]) && p.includes(nameOf(c[0])));
            if (alts.length > 1) requires = [...requires.filter((c) => !alts.includes(c)), alts.flat()];
        }
        // карточки в одной части критериев — это «или» (flame order, stone order, storm order, or wave order)
        for (const part of (f.prerequisitesText || '').toLowerCase().split(/;\s*/)) {
            const hit = options.filter((o) => part.includes(o.nameEn.toLowerCase() + SUB.prereqSuffix)
                // «divine or occult patron», «bloodline that grants arcane spells» — любая карточка этих традиций
                || (o.tradition && part.includes(SUB.prereqSuffix.trim())
                    && (o.tradition === 'any' ? /\b(arcane|divine|occult|primal)\b/.test(part) : new RegExp(`\\b${o.tradition}\\b`).test(part)))).map((o) => o.id);
            for (const id of [...hit]) for (const alt of countsAs.get(id) || []) if (!hit.includes(alt)) hit.push(alt);
            if (hit.length) requires.push(hit);
            for (const c of CARDS) {
                const ids = cardMatch.filter((m) => m.group === c.group && m.re.test(part)).map((m) => m.id);
                if (ids.length) requires.push(ids);
            }
            // matchNames: карточки, названные в части критериев («of verse unbroken or peerless under heaven»)
            for (const c of CARDS.filter((x) => x.matchNames)) {
                const ids = nodes.filter((n) => n.kind === 'option' && n.group === c.group && part.includes(n.nameEn.toLowerCase())).map((n) => n.id);
                if (ids.length) requires.push(ids);
            }
        }
        // traitRequires: черта с признаком карточки требует эту карточку (импульс fire — стихию Fire; составной — обе)
        for (const c of CARDS.filter((x) => x.traitRequires)) {
            for (const t of f.traits || []) {
                const id = `${c.prefix}-${t.slug}`;
                if (nodes.some((n) => n.id === id && n.group === c.group) && !requires.some((cl) => cl.includes(id))) requires.push([id]);
            }
        }
        const ov = OVERRIDES[f.nameEn];
        if (ov) {
            requires = (ov.requires ?? requires).map((c) => c.map((id) => (id.startsWith('@') ? idByName.get(id.slice(1)) : id)));
            forbids = ov.forbids ?? forbids;
            if (ov.levelWith) levelWith = ov.levelWith;
        } else if (f.prerequisitesText && requires.length === 0) {
            const parts = f.prerequisitesText.split(/;\s*/).filter((p) => p.trim());
            if (!parts.every((p) => PASSIVE_PREREQ.some((re) => re.test(p.trim())))) {
                warnings.push(`${f.name}: критерии не распознаны → «${f.prerequisitesText}»`);
            }
        }
        add({
            id: `feat-${f.id}`, kind: 'feat', name: f.name, nameEn: f.nameEn, level: f.level, url: f.url,
            actions: f.actions, traits: f.traits.filter((t) => t.slug !== SLUG), rarity: f.rarity,
            legacy: f.legacy, source: f.source,
            prereqText: f.prerequisitesText, prereqHtml: f.prerequisitesHtml,
            fields: f.fields, html: f.html, requires, forbids, ...(levelWith ? { levelWith } : {}),
            ...(grantors.has(f.nameEn) ? { grantedBy: grantors.get(f.nameEn) } : {}),
            image: FEAT_IMAGES[f.nameEn] || null,
        });
        if (!FEAT_IMAGES[f.nameEn]) noImage.push(f.name);
    }
    if (noImage.length) warnings.push(`без своей иконки (берётся иконка темы): ${noImage.length} черт`);

    // --- Дерево: родитель черты — черта-критерий старшего уровня, иначе тема ---
    const byId = new Map(nodes.map((n) => [n.id, n]));
    const featNodes = nodes.filter((n) => n.kind === 'feat');
    for (const n of featNodes) {
        const featReqs = n.requires.flat().filter((id) => byId.get(id)?.kind === 'feat')
            .sort((a, b) => byId.get(b).level - byId.get(a).level);
        n.parentId = featReqs[0] || THEME_BY_NAME[n.nameEn] || null;
        if (!n.parentId) warnings.push(`${n.name}: тема не определена — допишите themeByName`);
    }
    for (const n of featNodes) {
        let cur = n;
        while (byId.get(cur.parentId)?.kind === 'feat') cur = byId.get(cur.parentId);
        n.theme = cur.parentId;
        n.image = n.image || THEME_IMAGE[n.theme] || null;
    }
    const edges = [];
    const pushEdge = (from, to, kind) => {
        if (!edges.some((e) => e.from === from && e.to === to)) edges.push({ from, to, kind });
    };
    for (const th of THEMES) pushEdge('root', th.id, 'struct');
    for (const n of featNodes) {
        if (byId.get(n.parentId)?.kind === 'hub') pushEdge(n.parentId, n.id, 'theme');
        for (const clause of n.requires) {
            for (const from of clause) if (byId.get(from)?.kind === 'feat') pushEdge(from, n.id, clause.length > 1 ? 'or' : 'req');
        }
    }
    for (const e of edges) e.primary = byId.get(e.to).parentId === e.from || e.kind === 'struct';

    const layout = computeTreeLayout(nodes, edges, { log: true, themeOrder: rules.themes });

    return {
        meta: {
            classId: rules.class.id, className: LA.root.name, classGen: rules.class.gen,
            source: raw.source, sourceName: raw.sourceName, fetchedAt: raw.fetchedAt,
            featLevels: rules.class.featLevels,
            maxLevel: MAX_LEVEL,
            note: 'English · Archives of Nethys',
            bonusSlots: rules.bonusSlots || [],
            cardGroups: rules.cardGroups,
            filters: rules.filters,
            legacyThemes: rules.legacyThemes || [],
            legend: rules.legend,
            updateCmd: `node tools/fetch-class-aon.mjs ${cls}`,
            geometry: GEOMETRY, layout: layout.stats, bounds: layout.bounds, grid: layout.grid,
        },
        nodes,
        edges,
        warnings,
        labels,
    };
}

/** Тексты переводов всех других собранных классов: [{ cls, texts: { <язык>: { <id узла>: поля } } }]. */
async function otherClassTexts(cls) {
    const out = [];
    for (const d of await fs.readdir(path.join(ROOT, 'data'), { withFileTypes: true })) {
        if (!d.isDirectory() || ['schema', 'cache', cls].includes(d.name)) continue;
        const ctx = { window: {} };
        vm.createContext(ctx);
        for (const lang of ['pf2ru', 'doc']) {
            const file = path.join(classDir(d.name, 'build'), `text-${lang}.js`);
            try { vm.runInContext(await fs.readFile(file, 'utf8'), ctx); } catch { /* перевода нет */ }
        }
        if (ctx.window.CLASS_TEXT) out.push({ cls: d.name, texts: ctx.window.CLASS_TEXT });
    }
    return out;
}

/**
 * Переводы pf2.ru и Дока и Юры. id черт у классов общие (id AoN), поэтому черта, которая есть у другого
 * класса в переводе, берёт его текст; если и там она показана оригиналом (есть note) — оригинал с
 * пометкой. Корень и темы — подписи из labels.json.
 */
async function translations(cls, graph, labels, slug, rules, raw) {
    const others = await otherClassTexts(cls);
    const NOTE = { pf2ru: labels.notes.noRu, doc: labels.notes.noDoc };
    // свой перевод pf2.ru (tools/fetch-class-pf2ru.mjs): черты, карточки подкласса, особенности класса
    let ru = null;
    try { ru = await readSource(cls, 'pf2ru'); } catch { /* нет */ }
    // свой перевод Дока и Юры из Foundry VTT (data/<класс>/source/doc-foundry.json, tools/foundry-text.mjs)
    let docFeats = null, docSrc = null;
    try { docSrc = await readSource(cls, 'doc-foundry'); } catch { /* нет */ }
    if (docSrc) docFeats = foundryFeats(docSrc);
    const docFeatures = docSrc ? foundryCards(docSrc, 'features') : null;
    const docOptions = docSrc ? foundryCards(docSrc, 'options') : {};
    const ownDocN = { feats: 0, options: 0, features: 0 };
    const out = {}, own = {};
    const ownRu = { feats: 0, options: 0, features: 0 };
    /** Особенность класса: перевод pf2.ru или оригинал AoN (en: true). */
    const featureSets = { pf2ru: ru?.features, doc: docFeatures };
    // у перевода Дока и Юры ссылка — на их сайт, не на мир Foundry, откуда выгружен текст
    const sourceUrl = { pf2ru: ru?.source, doc: 'https://pf2e.ru' };
    const ownerName = { pf2ru: 'pf2.ru', doc: 'в переводе Дока и Юры' };
    const docCfg = rules.docFoundry || {};
    /** Название особенности в переводе: у Дока и Юры может называться иначе (rules.docFoundry.features). */
    const featureKey = (name, lang) => (lang === 'doc' && name in (docCfg.features || {}) ? docCfg.features[name] : name);
    const feature = (f, lang = 'pf2ru') => {
        const key = featureKey(f.name, lang);
        const hit = lang === 'doc' ? featureSets.doc?.[nameKey(key)] : featureSets[lang]?.[key];
        return hit ? { ...hit, url: f.url } : { ...f, en: true };
    };
    /** Группа выбора → особенность класса, которая её описывает. */
    const groupFeature = new Map();
    if (rules.aon.subclass && raw.subclass?.feature) groupFeature.set(rules.aon.subclass.group, raw.subclass.feature);
    for (const c of [...(rules.aon.choices || []), ...(rules.aon.cards || [])]) {
        const f = c.feature && raw.features.find((x) => x.name === c.feature);
        if (f) groupFeature.set(c.group, f);
    }
    for (const lang of ['pf2ru', 'doc']) {
        out[lang] = {};
        own[lang] = [];
        for (const n of graph.nodes) {
            if (n.kind !== 'feat' && n.kind !== 'option') {
                const t = labels.texts[lang]?.[n.id];
                if (featureSets[lang] && (n.kind === 'root' || groupFeature.has(n.id))) {
                    const counter = lang === 'pf2ru' ? ownRu : ownDocN;
                    if (n.kind === 'root') {
                        // описание корня — особенности класса, как у оригинала (без выборов: они в своих группах)
                        const choice = new Set([...(rules.aon.choices || []), ...(rules.aon.cards || [])].map((c) => c.feature));
                        // пустая строка в rules.docFoundry.features — текст особенности входит в предыдущую
                        const list = raw.features.filter((f) => !choice.has(f.name) && featureKey(f.name, lang) !== '').map((f) => feature(f, lang));
                        out[lang][n.id] = {
                            ...t,
                            html: list.map((f, i) => `${i ? '<hr>' : ''}<h4 class="sub-ability"><a href="${f.en ? f.url : sourceUrl[lang]}">${f.name}</a></h4>${f.html}`).join(''),
                            note: list.some((f) => f.en) ? `Части особенностей нет ${lang === 'pf2ru' ? 'на ' : ''}${ownerName[lang]} — они показаны оригиналом Archives of Nethys.` : null,
                        };
                        counter.features += list.filter((f) => !f.en).length;
                    } else {
                        const f = feature(groupFeature.get(n.id), lang);
                        out[lang][n.id] = { ...t, html: f.html, url: f.en ? f.url : sourceUrl[lang], ...(f.en ? { note: labels.notes.ownEn } : {}) };
                        if (!f.en) counter.features++;
                    }
                    continue;
                }
                if (t) out[lang][n.id] = { ...t, ...(n.kind === 'root' ? { note: labels.notes.ownEn } : {}) };
                continue;
            }
            // название в Foundry: из rules.docFoundry.feats, иначе как у AoN (сравнение по nameKey)
            const docHit = docFeats?.[nameKey(docCfg.feats?.[n.nameEn] ?? n.nameEn)];
            if (lang === 'doc' && docHit) {
                out[lang][n.id] = { ...docHit, note: null };
                if (n.kind === 'feat') ownDocN.feats++; else ownDocN.options++;
                continue;
            }
            if (lang === 'doc' && n.kind === 'option' && docOptions[nameKey(n.nameEn)]) {
                out[lang][n.id] = { ...docOptions[nameKey(n.nameEn)], note: null };
                ownDocN.options++;
                continue;
            }
            if (lang === 'pf2ru' && ru) {
                const f = ru.feats?.[n.nameEn];
                if (f) {
                    out[lang][n.id] = { name: f.name, html: f.html, prereqText: f.prereqText, prereqHtml: f.prereqHtml,
                        fields: f.fields, traits: (f.traits || []).filter((tr) => tr.slug !== slug), url: f.url, source: f.source };
                    if (n.kind === 'feat') ownRu.feats++; else ownRu.options++;
                    continue;
                }
                // карточки подкласса и наборов из категорий AoN (по английскому названию)
                const o = n.kind === 'option' && ru.options?.[n.nameEn];
                if (o) { out[lang][n.id] = { name: o.name, html: o.html, url: o.url }; ownRu.options++; continue; }
            }
            const hit = others.map((o) => ({ cls: o.cls, c: o.texts[lang]?.[n.id] })).find((x) => x.c && !x.c.note);
            if (!hit) { out[lang][n.id] = { note: NOTE[lang] }; continue; }
            const t = {};
            for (const k of ['name', 'html', 'prereqText', 'prereqHtml', 'fields', 'url', 'source']) if (hit.c[k] !== undefined) t[k] = hit.c[k];
            if (hit.c.traits) t.traits = hit.c.traits.filter((tr) => tr.slug !== slug);
            out[lang][n.id] = t;
            own[lang].push(hit.cls);
        }
    }
    const from = (list) => (list.length ? `${list.length} (из: ${[...new Set(list)].join(', ')})` : '0');
    if (ru) console.log(`  перевод pf2.ru: черт ${ownRu.feats}, карточек ${ownRu.options}, особенностей ${ownRu.features}`);
    if (docSrc) console.log(`  перевод Дока и Юры (Foundry): черт ${ownDocN.feats}, карточек ${ownDocN.options}, особенностей ${ownDocN.features}`);
    console.log(`  переводы из других классов — pf2.ru: ${from(own.pf2ru)}, Док и Юра: ${from(own.doc)}; остальное — оригинал AoN`);
    return out;
}

/** Собрать класс: граф и тексты → data/<класс>/build/. */
export async function writeAonClass(cls, raw, by) {
    const { labels, ...graph } = await buildAonClassGraph(cls, raw);
    const rules = await readManual(cls, 'rules');
    await writeBuild(cls, graph, labels.langs, await translations(cls, graph, labels, rules.aon.trait.toLowerCase(), rules, raw), by);
}

// запуск как скрипта: node tools/build-class-aon.mjs <класс> — пересобрать из data/<класс>/source/aon.json
if (isMain(import.meta.url)) {
    const cls = process.argv[2];
    if (!cls) { console.error('укажите класс: node tools/build-class-aon.mjs fighter'); process.exit(1); }
    await writeAonClass(cls, await readSource(cls, 'aon'), `tools/build-class-aon.mjs ${cls}`);
}
