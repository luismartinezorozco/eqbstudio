// Genera dist/ a partir de index.html: compila Tailwind y crea un HTML por ruta
// con su propio título, descripción y URL canónica (los toma de `pageMeta`).
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
const dist = path.join(root, 'dist');
const SITE = 'https://www.eqbstudio.com.co';

const source = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

const metaMatch = source.match(/const pageMeta = (\{[\s\S]*?\n {8}\});/);
if (!metaMatch) throw new Error('No se encontró pageMeta en index.html');
const pageMeta = vm.runInNewContext(`(${metaMatch[1]})`);

const escapeHtml = (text) =>
    text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Falla si el texto esperado no está exactamente una vez, para no publicar páginas a medias.
function replaceOnce(html, pattern, replacement) {
    const count = (html.match(new RegExp(pattern.source, 'g')) || []).length;
    if (count !== 1) throw new Error(`Se esperaba 1 coincidencia de ${pattern} y hay ${count}`);
    return html.replace(pattern, () => replacement);
}

function renderPage(pageId, meta) {
    const title = escapeHtml(meta.title);
    const description = escapeHtml(meta.description);
    const url = SITE + meta.path;
    let html = source;
    html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
    html = replaceOnce(html, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${description}">`);
    html = replaceOnce(html, /<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${title}">`);
    html = replaceOnce(html, /<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${description}">`);
    html = replaceOnce(html, /<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`);
    html = replaceOnce(
        html,
        /<link rel="canonical" id="canonical-link" href="[^"]*">/,
        pageId === '404' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" id="canonical-link" href="${url}">`
    );
    html = replaceOnce(html, /class="page-view active-page"/, 'class="page-view"');
    html = replaceOnce(html, new RegExp(`id="page-${pageId}" class="page-view"`), `id="page-${pageId}" class="page-view active-page"`);
    return html;
}

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist);
fs.cpSync(path.join(root, 'assets'), path.join(dist, 'assets'), { recursive: true });
for (const file of ['favicon.ico', 'robots.txt', 'sitemap.xml']) {
    fs.copyFileSync(path.join(root, file), path.join(dist, file));
}

for (const [pageId, meta] of Object.entries(pageMeta)) {
    const file = pageId === 'inicio' ? 'index.html' : `${pageId}.html`;
    fs.writeFileSync(path.join(dist, file), renderPage(pageId, meta));
}

execFileSync(
    process.execPath,
    [require.resolve('tailwindcss/lib/cli.js'), '-i', 'scripts/tailwind.css', '-o', 'dist/assets/styles.css', '--minify'],
    { cwd: root, stdio: 'inherit' }
);

console.log(`Listo: ${Object.keys(pageMeta).length} páginas en dist/`);
