#!/usr/bin/env node
// Простой статический сервер:  node tools/serve.mjs [порт]
// (приложение работает и при открытии index.html напрямую, сервер — для удобства)
//
// Инструмент разработчика (только через этот сервер): откройте страницу с ?dev, например
// http://localhost:5173/?class=wizard&dev — в правой панели у узла появится выбор иконки.
// Выбор пишется в data/<класс>/manual/images.json, затем класс пересобирается (build-graph / build-wizard).
import http from 'node:http';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { buildClassIndex } from './build-class-index.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.argv[2]) || 5173;
const TYPES = {
    '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.webp': 'image/webp',
    '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml',
};

// ---------- dev: иконки узлов ----------
// сборщик класса: поборник и волшебник — свои, остальные — build-class-aon.mjs (список классов — data/classes.json)
const SPECIAL_BUILDERS = { champion: ['tools/build-graph.mjs'], wizard: ['tools/build-wizard.mjs'] };
const BUILDERS = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(ROOT, 'data/classes.json'), 'utf8')).classes
    .map((c) => [c.id, SPECIAL_BUILDERS[c.id] || ['tools/build-class-aon.mjs', c.id]]));
const IMAGES_DIR = path.join(ROOT, 'images');
const IMAGE_RE = /\.(webp|png|jpg|jpeg|svg)$/i;
// скриншоты переводов — не иконки
const SKIP_DIRS = new Set(['foundryDocTranslation', 'foundryDocTranslationChamp']);

async function listImages(dir = IMAGES_DIR, rel = '') {
    const out = [];
    for (const e of await fsp.readdir(dir, { withFileTypes: true })) {
        const r = rel ? `${rel}/${e.name}` : e.name;
        if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) out.push(...await listImages(path.join(dir, e.name), r)); }
        else if (IMAGE_RE.test(e.name)) out.push(r);
    }
    return out.sort((a, b) => a.localeCompare(b));
}
const manualFile = (cls) => path.join(ROOT, 'data', cls, 'manual', 'images.json');
const readJson = async (f) => JSON.parse(await fsp.readFile(f, 'utf8'));
const runBuild = (cls) => new Promise((resolve, reject) => {
    execFile(process.execPath, BUILDERS[cls], { cwd: ROOT }, (err, stdout, stderr) =>
        err ? reject(new Error(stderr || err.message)) : resolve(stdout));
});
const readBody = (req) => new Promise((resolve, reject) => {
    let s = '';
    req.on('data', (c) => { s += c; if (s.length > 1e5) req.destroy(); });
    req.on('end', () => resolve(s));
    req.on('error', reject);
});
const sendJson = (res, code, obj) => res.writeHead(code, { 'Content-Type': TYPES['.json'] }).end(JSON.stringify(obj));

async function devApi(req, res, url) {
    const cls = new URL(req.url, 'http://x').searchParams.get('class');
    if (!BUILDERS[cls]) return sendJson(res, 400, { error: 'неизвестный класс' });
    // список файлов и текущие назначения
    if (url === '/__dev/images' && req.method === 'GET') {
        return sendJson(res, 200, { files: await listImages(), manual: await readJson(manualFile(cls)) });
    }
    // назначить иконку: { section: 'nodes' | 'feats', key, image | null (сбросить) }
    if (url === '/__dev/image' && req.method === 'POST') {
        const { section, key, image } = JSON.parse(await readBody(req));
        if (!['nodes', 'feats'].includes(section) || typeof key !== 'string' || !key) return sendJson(res, 400, { error: 'неверный узел' });
        if (image !== null && !(await listImages()).includes(image)) return sendJson(res, 400, { error: 'нет такого файла' });
        const f = manualFile(cls);
        const j = await readJson(f);
        if (image === null) delete j[section][key];
        else j[section][key] = image;
        await fsp.writeFile(f, JSON.stringify(j, null, 2) + '\n');
        // значок корня виден и на стартовой странице — индекс классов пересобирается вместе с классом
        try { await runBuild(cls); await buildClassIndex(); } catch (e) { return sendJson(res, 500, { error: `сборка не удалась: ${e.message}` }); }
        return sendJson(res, 200, { ok: true });
    }
    return sendJson(res, 404, { error: 'нет такого запроса' });
}

http.createServer((req, res) => {
    const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (url.startsWith('/__dev/')) {
        devApi(req, res, url).catch((e) => sendJson(res, 500, { error: e.message }));
        return;
    }
    const file = path.join(ROOT, url === '/' ? 'index.html' : url);
    if (!file.startsWith(ROOT)) { res.writeHead(403).end(); return; }
    fs.readFile(file, (err, buf) => {
        if (err) { res.writeHead(404).end('not found'); return; }
        res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
        res.end(buf);
    });
}).listen(PORT, '127.0.0.1', () => console.log(`http://localhost:${PORT}  (выбор иконок: http://localhost:${PORT}/?dev)`));
