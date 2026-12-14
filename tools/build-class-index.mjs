#!/usr/bin/env node
// Список классов для стартовой страницы и меню:  node tools/build-class-index.mjs
// Берёт data/classes.json (порядок, редкость, названия) и значок корня из data/<класс>/build/graph.js,
// пишет data/classes.js (window.CLASS_INDEX). Запускайте после смены значка корня класса или нового класса.
import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export async function buildClassIndex() {
    const { classes } = JSON.parse(await fs.readFile(path.join(ROOT, 'data/classes.json'), 'utf8'));
    const langs = new Map();
    const out = [];
    for (const c of classes) {
        const ctx = { window: {} };
        vm.createContext(ctx);
        vm.runInContext(await fs.readFile(path.join(ROOT, 'data', c.id, 'build', 'graph.js'), 'utf8'), ctx);
        const graph = ctx.window.CLASS_DATA;
        const root = graph.nodes.find((n) => n.id === 'root');
        for (const l of graph.meta.langs || []) if (!langs.has(l.id)) langs.set(l.id, { id: l.id, label: l.label, title: l.title });
        out.push({ ...c, image: root?.image || null });
    }
    const ORDER = ['aon', 'pf2ru', 'doc'];
    const index = { langs: [...langs.values()].sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id)), classes: out };
    const js = '// Сгенерировано tools/build-class-index.mjs — не редактируйте вручную (правьте data/classes.json).\n'
        + `window.CLASS_INDEX = ${JSON.stringify(index, null, 1)};\n`;
    await fs.writeFile(path.join(ROOT, 'data/classes.js'), js);
    return index;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const index = await buildClassIndex();
    console.log(`✓ data/classes.js — классов ${index.classes.length}, переводов ${index.langs.length}`);
}
