// ============================================================
// Перевод pf2.ru для классов с AoN — тексты к тем же узлам, что в data/<класс>/source/aon.json.
//
//   node tools/fetch-class-pf2ru.mjs fighter rogue …   — скачать (с кешем в data/cache/<класс>-ru) и пересобрать
//   node tools/fetch-class-pf2ru.mjs fighter --force   — перекачать
//
// Граф не меняется, меняется только текст узлов перевода pf2.ru:
//   • черты — по id (на pf2.ru и AoN они совпадают), при расхождении — по английскому названию;
//     черты, которые pf2.ru помечает как непереведённые, не берём (остаётся оригинал AoN с пометкой);
//   • карточки подкласса — со страницы класса (якоря <rules.pf2ru.cards>-<slug>), по slug английского названия
//     (cardAlias — если slug на pf2.ru другой);
//   • особенности класса (описание корня и групп) — разделы страницы класса по русскому заголовку
//     (rules.pf2ru.features: английское название на AoN → заголовок на pf2.ru). Сами не переводим: чего нет
//     на pf2.ru, остаётся оригиналом AoN.
// Результат: data/<класс>/source/pf2ru.json; затем класс пересобирается (tools/build-class-aon.mjs).
// ============================================================

import path from 'node:path';
import { readSource, readManual, writeSource } from './class-build.mjs';
import { DATA_DIR, BASE, get, readTables, parseViewbox, parseItemCards, parseTraits, cleanHtml, stripTags } from './pf2-common.mjs';
import { writeAonClass } from './build-class-aon.mjs';
import { slugify } from './aon-common.mjs';

/** Убирает блоки <div class="viewbox">…</div> (вложенные карточки действий — их нет и в тексте AoN). */
function dropViewboxes(html) {
    let out = html;
    for (let i = out.indexOf('<div class="viewbox"'); i >= 0; i = out.indexOf('<div class="viewbox"', i)) {
        const re = /<\/?div\b/g;
        re.lastIndex = i;
        let depth = 0, end = out.length, m;
        while ((m = re.exec(out))) {
            depth += m[0] === '<div' ? 1 : -1;
            if (depth === 0) { end = out.indexOf('>', m.index) + 1; break; }
        }
        out = out.slice(0, i) + out.slice(end);
    }
    return out;
}

/**
 * Разделы вкладки «Особенности» страницы класса: русский заголовок → HTML раздела. Раздел h2 включает
 * свои подразделы h3 (их заголовки — жирной строкой); подраздел h3 доступен и отдельно («Фамильяр» у ведьмы).
 */
function featureSections(page, own = new Set()) {
    const start = page.indexOf('id="details"');
    const featsTab = page.indexOf('id="feats"', start);
    let details = page.slice(start, featsTab > start ? featsTab : undefined);
    // конец вкладки — блок готовых персонажей и подвал
    const tail = details.search(/<footer|<div class="file-container"/);
    if (tail >= 0) details = details.slice(0, tail);
    const heads = [...details.matchAll(/<h([23])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => ({
        level: Number(m[1]), at: m.index, end: m.index + m[0].length,
        title: m[2].replace(/<[^>]+>/g, ' ').replace(/уровень\s+\d+/i, '').replace(/\s+/g, ' ').trim(),
    }));
    const out = {};
    heads.forEach((h, i) => {
        const next = heads.slice(i + 1).find((x) => x.level <= h.level);
        const stop = next ? next.at : details.length;
        // подразделы, взятые отдельными особенностями (own), из раздела убираем — иначе текст повторится
        let body = '', from = h.end;
        for (const [j, s] of heads.entries()) {
            if (j <= i || s.at >= stop || s.level <= h.level || !own.has(s.title)) continue;
            body += details.slice(from, s.at);
            const after = heads.slice(j + 1).find((x) => x.level <= s.level);
            from = Math.min(after ? after.at : stop, stop);
        }
        body += details.slice(from, stop);
        body = body
            .replace(/<a class="anchor--link"[^>]*>\s*<\/a>/g, '')
            .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/g, (_, t) => `<p><strong>${t.replace(/<[^>]+>/g, '').trim()}</strong></p>`);
        body = cleanHtml(dropViewboxes(body)).replace(/^(<br>\s*)+|(<br>\s*)+$/g, '').trim();
        if (!(h.title in out)) out[h.title] = body;
    });
    return out;
}

async function fetchClass(cls) {
    const rules = await readManual(cls, 'rules');
    const cfg = rules.pf2ru;
    if (!cfg) throw new Error(`data/${cls}/manual/rules.json: нет раздела pf2ru`);
    const aon = await readSource(cls, 'aon');
    const CACHE = path.join(DATA_DIR, 'cache', `${cls}-ru`);
    const cached = (url, file) => get(url, path.join(CACHE, file));
    const slug = cfg.slug || cls;
    const page = await cached(`${BASE}/classes/${slug}?tab=feats`, 'class.html');

    // ---------- черты ----------
    const rows = readTables(page).filter((r) => r.item_type === 'feat' || (r.id && r.level_sort !== undefined));
    const byId = new Map(rows.map((r) => [Number(r.id), r]));
    const byName = new Map(rows.filter((r) => !r.is_legacy).map((r) => [r.name, r]));
    const feats = {};
    const missing = [], untranslated = [];
    for (const [i, f] of aon.feats.entries()) {
        process.stdout.write(`\r  ${cls}: черты ${i + 1}/${aon.feats.length}   `);
        const r = byId.get(f.id) || byName.get(f.nameEn);
        if (!r) { missing.push(f.nameEn); continue; }
        if (r.is_not_translated) { untranslated.push(f.nameEn); continue; }
        let page;
        try { page = await cached(`${BASE}/viewbox/feats/${r.id}?lang=ru`, `feat-${r.id}.html`); } catch (e) {
            // черта есть в таблице, но описания на pf2.ru нет (404) — считаем, что её нет
            if (!/^404 /.test(e.message)) throw e;
            missing.push(`${f.nameEn} (описание 404)`);
            continue;
        }
        const vb = parseViewbox(page);
        const prereq = r.prerequisites && r.prerequisites !== '-' ? r.prerequisites : '';
        const fields = { ...vb.fields };
        delete fields['Источник'];
        delete fields['Критерии'];
        feats[f.nameEn] = {
            name: r.rus_name || r.name,
            traits: parseTraits(r.traits).traits,
            html: vb.html,
            prereqHtml: prereq ? cleanHtml(prereq) : '',
            prereqText: prereq ? stripTags(prereq) : '',
            fields,
            url: BASE + encodeURI(r.item_url),
            source: r.source || '',
        };
    }
    process.stdout.write('\n');

    // ---------- карточки подкласса ----------
    const options = {};
    const noOption = [];
    // подкласс и наборы карточек из своих категорий AoN (сущности анимиста, иконы и эпитеты экземпляра, тактики командира)
    const aonOptions = [...new Map([...(aon.subclass?.options || []), ...Object.values(aon.cardSets || {}).flat()]
        .map((o) => [o.name, o])).values()];
    if (cfg.cards && aonOptions.length) {
        const norm = (s) => s.replace(/&#39;|'|’/g, '').toLowerCase().replace(/[^a-z]/g, '');
        const cards = [cfg.cards].flat().flatMap((prefix) => parseItemCards(page, prefix));
        for (const o of aonOptions) {
            const want = norm(cfg.cardAlias?.[o.name] || o.slug || slugify(o.name));
            const card = cards.find((c) => norm(c.slug) === want);
            if (card) options[o.name] = { name: card.name, html: card.html, url: card.url ? BASE + card.url : '' };
            else noOption.push(o.name);
        }
    }

    // ---------- особенности класса ----------
    const sections = featureSections(page, new Set(Object.values(cfg.features || {})));
    const features = {};
    const noFeature = [];
    for (const [en, ru] of Object.entries(cfg.features || {})) {
        if (sections[ru]) features[en] = { name: ru, html: sections[ru] };
        else noFeature.push(`${en} («${ru}»)`);
    }

    await writeSource(cls, 'pf2ru', {
        source: `${BASE}/classes/${slug}`,
        fetchedAt: new Date().toISOString(),
        feats, options, features,
    });
    console.log(`  ${cls}: черт ${Object.keys(feats).length}/${aon.feats.length}` +
        (aonOptions.length ? `, карточек ${Object.keys(options).length}/${aonOptions.length}` : '') +
        `, особенностей ${Object.keys(features).length}/${Object.keys(cfg.features || {}).length}`);
    if (missing.length) console.log(`    нет на pf2.ru (${missing.length}): ${missing.join(', ')}`);
    if (untranslated.length) console.log(`    не переведены на pf2.ru (${untranslated.length}): ${untranslated.join(', ')}`);
    if (noOption.length) console.log(`    карточки без перевода: ${noOption.join(', ')}`);
    if (noFeature.length) console.log(`    ! разделы не найдены: ${noFeature.join(', ')}`);

    await writeAonClass(cls, aon, `tools/build-class-aon.mjs ${cls}`);
}

const classes = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (!classes.length) { console.error('укажите классы: node tools/fetch-class-pf2ru.mjs fighter rogue'); process.exit(1); }
for (const cls of classes) await fetchClass(cls);
