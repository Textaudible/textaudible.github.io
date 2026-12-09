#!/usr/bin/env node
/**
 * Checks the built site in dist/ before it is deployed. No dependencies.
 *
 * 1. The legal Markdown files are byte-identical to the app repository at tag v1.3.0.
 * 2. Each legal page shows exactly the words of its Markdown file.
 * 3. No page loads anything from another site, and no page has a script, frame or form.
 * 4. Every page has lang="en", one h1, alt text on every image, the contact email and the copyright line.
 * 5. No em or en dashes, and the product name is never spelled "TextAudible".
 * 6. No link to this site has a # in it. The only exception is the skip link (#main), which keyboard
 *    and screen reader users need to jump past the header (WCAG 2.4.1).
 *
 * Exits with code 1 if any check fails.
 */
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');
const EMAIL = 'tumusimedavid14@gmail.com';
const COPYRIGHT = 'Copyright 2026 David TUMUSIME';

// SHA-256 of each file in 2musime/textaudible at tag v1.3.0. Update only when the source changes.
const LEGAL = [
  { file: 'src/legal/PRIVACY.md', source: 'docs/legal/PRIVACY.md', page: 'privacy-policy/index.html',
    sha256: '368dd0a0a41eb2a2a2ab72a07b4ab2e9b5391f9ab4f95e1cb43e1408c648ac07' },
  { file: 'src/legal/LICENSE.md', source: 'LICENSE.md', page: 'terms/index.html',
    sha256: 'bc03b0b9e21538f77679106a007a17d3ed67c4ef7b716fc0e9a11e1c59f400df' },
  { file: 'src/legal/ACCEPTABLE-USE.md', source: 'docs/legal/ACCEPTABLE-USE.md', page: 'acceptable-use/index.html',
    sha256: 'a1a6211c5f3d061145c38dcd7963cc7f382c7f5c1421585450947d2fb3982fe5' },
];

const failures = [];
const fail = (msg) => failures.push(msg);
const pass = (msg) => console.log(`  ok  ${msg}`);

const walk = (dir) => readdirSync(dir).flatMap((name) => {
  const p = join(dir, name);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

const decode = (s) => s
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
  .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');

const words = (s) => s.split(/\s+/).filter(Boolean);

/** Markdown source to plain words: remove only Markdown syntax, never text. */
function markdownWords(md) {
  let t = md;
  t = t.replace(/\\$/gm, '');                    // hard line break
  t = t.replace(/^\|[-| :]+\|$/gm, '');          // table separator rows
  t = t.replace(/^#+ /gm, '');                   // headings
  t = t.replace(/^- /gm, '');                    // list items
  t = t.replace(/\*\*/g, '').replace(/`/g, '').replace(/\|/g, ' ');
  t = t.replace(/(?<![\w*])\*([^*]+)\*(?![\w*])/g, '$1');
  return words(t);
}

/** Text inside <article class="legal-doc ...">. */
function articleWords(html) {
  const m = html.match(/<article class="legal-doc[^"]*"[^>]*>([\s\S]*?)<\/article>/);
  if (!m) return null;
  let h = m[1].replace(/<\/?(code|strong|em|a)\b[^>]*>/g, '');
  h = h.replace(/<[^>]+>/g, ' ');
  return words(decode(h));
}

console.log('\n1. Legal sources match tag v1.3.0');
for (const doc of LEGAL) {
  const hash = createHash('sha256').update(readFileSync(join(ROOT, doc.file))).digest('hex');
  hash === doc.sha256 ? pass(`${doc.file} (sha256 matches ${doc.source})`)
    : fail(`${doc.file} differs from ${doc.source} at v1.3.0`);
}

console.log('\n2. Legal pages show the documents word for word');
for (const doc of LEGAL) {
  const expected = markdownWords(readFileSync(join(ROOT, doc.file), 'utf8'));
  const actual = articleWords(readFileSync(join(DIST, doc.page), 'utf8'));
  if (!actual) { fail(`${doc.page}: no <article class="legal-doc">`); continue; }
  const same = expected.length === actual.length && expected.every((w, i) => w === actual[i]);
  if (same) {
    const version = readFileSync(join(ROOT, doc.file), 'utf8').match(/Version [\d.]+, [^*]+/)[0];
    pass(`${doc.page}: ${actual.length} words identical [${version}]`);
  } else {
    const i = expected.findIndex((w, k) => w !== actual[k]);
    fail(`${doc.page}: text differs at word ${i}: expected "${expected.slice(i, i + 6).join(' ')}", got "${actual.slice(i, i + 6).join(' ')}"`);
  }
}

const htmlFiles = walk(DIST).filter((f) => f.endsWith('.html'));
const cssFiles = walk(DIST).filter((f) => f.endsWith('.css'));
const isRedirect = (html) => /http-equiv="refresh"/i.test(html);

console.log(`\n3. No third-party requests (${htmlFiles.length} HTML, ${cssFiles.length} CSS files)`);
for (const f of htmlFiles) {
  const html = readFileSync(f, 'utf8');
  const rel = relative(DIST, f);
  if (/<(script|iframe|form|embed|object|frame)\b/i.test(html)) fail(`${rel}: has a script, frame, form or embed`);
  // Tags that make the browser fetch something. Plain <a href> links and the canonical link do not.
  for (const tag of html.match(/<(img|link|source|video|audio|track|input|meta)\b[^>]*>/gi) ?? []) {
    if (/rel="canonical"/.test(tag) || /property="og:/.test(tag)) continue;
    if (/(src|href|srcset|poster|content)="(https?:)?\/\/[^"]*/i.test(tag) && !/http-equiv="Content-Security-Policy"/.test(tag)) {
      fail(`${rel}: loads from another site: ${tag}`);
    }
  }
  if (/style="[^"]*url\(/i.test(html)) fail(`${rel}: inline style with url()`);
  if (!/http-equiv="Content-Security-Policy"/.test(html) && !isRedirect(html)) fail(`${rel}: no Content Security Policy`);
}
for (const f of cssFiles) {
  const css = readFileSync(f, 'utf8');
  if (/@import|url\(\s*["']?(https?:)?\/\//i.test(css)) fail(`${relative(DIST, f)}: CSS loads from another site`);
}
if (!failures.some((m) => /another site|script/.test(m))) pass('no script, frame, form, or off-site image, style, font or media');

console.log('\n4. Every page: lang, one h1, alt text, contact email, copyright');
for (const f of htmlFiles) {
  const html = readFileSync(f, 'utf8');
  const rel = relative(DIST, f);
  if (isRedirect(html)) { pass(`${rel}: redirect page, skipped`); continue; }
  const problems = [];
  if (!/<html lang="en"/.test(html)) problems.push('lang="en" missing');
  const h1 = (html.match(/<h1\b/g) ?? []).length;
  if (h1 !== 1) problems.push(`${h1} h1 elements`);
  if ((html.match(/<img\b(?![^>]*\balt=)[^>]*>/g) ?? []).length) problems.push('image without alt');
  if (!html.includes(`mailto:${EMAIL}`)) problems.push('contact email missing');
  if (!html.includes(COPYRIGHT)) problems.push('copyright missing');
  if (!/<title>[^<]+<\/title>/.test(html)) problems.push('title missing');
  if (!/<meta name="description" content="[^"]+"/.test(html)) problems.push('description missing');
  problems.length ? fail(`${rel}: ${problems.join(', ')}`) : pass(rel);
}

console.log('\n5. Writing rules');
let writing = true;
for (const f of htmlFiles) {
  const html = readFileSync(f, 'utf8');
  if (/[–—]/.test(html)) { writing = false; fail(`${relative(DIST, f)}: em or en dash`); }
  if (/TextAudible/.test(html)) { writing = false; fail(`${relative(DIST, f)}: "TextAudible" spelling`); }
}
if (writing) pass('no em or en dashes, no "TextAudible"');

console.log('\n6. Links have no #');
let hashFree = true;
for (const f of htmlFiles) {
  const html = readFileSync(f, 'utf8');
  for (const [tag, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]*#[^"]*)"[^>]*>/g)) {
    if (/^(https?:)?\/\//.test(href) && !href.includes('textaudible.github.io')) continue; // other sites
    if (href === '#main' && /class="skip-link"/.test(tag)) continue;
    hashFree = false;
    fail(`${relative(DIST, f)}: link with #: ${href}`);
  }
}
if (hashFree) pass('no # links, apart from the skip link');

if (failures.length) {
  console.error(`\nFAILED (${failures.length}):`);
  for (const m of failures) console.error(`  x  ${m}`);
  process.exit(1);
}
console.log('\nAll checks passed.\n');
