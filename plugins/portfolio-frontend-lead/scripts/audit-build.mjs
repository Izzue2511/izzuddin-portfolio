#!/usr/bin/env node
// Checks a built static site. Needs Node 22+, installs nothing.
// Usage: node audit-build.mjs <build-folder> [live-url]
// Exits with 1 when it finds an error. Warnings alone exit with 0.
import { existsSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
import { extname, join, relative, resolve, sep } from 'node:path';
import { gzipSync } from 'node:zlib';

const [folder, live] = process.argv.slice(2);
if (!folder || !existsSync(join(folder, 'index.html')) || (live && !/^https?:\/\//.test(live))) {
  console.error('Usage: node audit-build.mjs <build-folder with index.html> [live http(s) url]');
  process.exit(2);
}

const root = resolve(folder);
const found = [];
const error = (where, text) => found.push({ level: 'error', where, text });
const warn = (where, text) => found.push({ level: 'warning', where, text });
const kb = (bytes) => `${(bytes / 1024).toFixed(1)} KB`;

const files = (await readdir(root, { recursive: true, withFileTypes: true }))
  .filter((entry) => entry.isFile())
  .map((entry) => join(entry.parentPath, entry.name));

/** Opening tags with their attributes. Comments, scripts and styles are blanked first. */
function readTags(html) {
  const plain = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/(<(script|style)\b[^>]*>)[\s\S]*?(<\/\2>)/gi, '$1$3');
  return [...plain.matchAll(/<([a-z][\w-]*)((?:\s+[^\s=>"'/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*\/?>/gi)].map((match) => ({
    name: match[1].toLowerCase(),
    after: plain.slice(match.index + match[0].length),
    attributes: Object.fromEntries(
      [...match[2].matchAll(/([^\s=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s]+)))?/g)].map((a) => [a[1].toLowerCase(), a[2] ?? a[3] ?? a[4] ?? '']),
    ),
  }));
}

const pages = new Map();
for (const file of files.filter((path) => path.endsWith('.html'))) {
  const html = await readFile(file, 'utf8');
  pages.set(file, { html, tags: readTags(html) });
}

/** The file that an address on this site opens, or undefined. */
function fileFor(path) {
  const clean = join(root, decodeURIComponent(path));
  if (clean !== root && !clean.startsWith(root + sep)) return undefined;
  return [clean, join(clean, 'index.html'), `${clean}.html`].find((option) => files.includes(option));
}

for (const [file, { html, tags }] of pages) {
  const page = relative(root, file).replaceAll('\\', '/');
  const address = `/${page.replace(/index\.html$/, '')}`;
  const all = (name) => tags.filter((tag) => tag.name === name);
  const meta = (key) => all('meta').find(({ attributes: a }) => a.name === key || a.property === key)?.attributes.content;
  const hidden = page === '404.html' || /noindex/.test(meta('robots') ?? '');

  if (!all('html')[0]?.attributes.lang) error(page, 'The html element has no lang.');
  if (!/<title>[^<]+<\/title>/i.test(html)) error(page, 'No title.');
  if (!meta('viewport')) error(page, 'No viewport meta tag.');
  if (/user-scalable\s*=\s*no|maximum-scale\s*=\s*1(\D|$)/.test(meta('viewport') ?? '')) error(page, 'Zoom is blocked.');
  if (!all('main').length) error(page, 'No main landmark.');
  if (!hidden) {
    if (!meta('description')) warn(page, 'No description.');
    if (!all('link').some(({ attributes: a }) => a.rel === 'canonical')) warn(page, 'No canonical link.');
    if (!meta('og:image')) warn(page, 'No sharing picture (og:image).');
    else if (!meta('og:image:alt')) warn(page, 'The sharing picture has no alt text (og:image:alt).');
    if (!/application\/ld\+json/.test(html)) warn(page, 'No structured data (JSON-LD).');
  }

  const headings = tags.filter(({ name }) => /^h[1-6]$/.test(name)).map(({ name }) => Number(name[1]));
  if (headings.filter((level) => level === 1).length !== 1) error(page, `Has ${headings.filter((level) => level === 1).length} h1 headings instead of one.`);
  headings.forEach((level, i) => {
    if (i && level > headings[i - 1] + 1) error(page, `Heading ${i + 1} jumps from h${headings[i - 1]} to h${level}.`);
  });

  const ids = tags.map(({ attributes }) => attributes.id).filter(Boolean);
  for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i))) error(page, `The id "${id}" is used more than once.`);

  for (const { attributes: a } of all('img')) {
    if (a.alt === undefined) error(page, `Image without alt: ${a.src}`);
    if (!a.width || !a.height) warn(page, `Image without width and height: ${a.src}`);
  }
  for (const name of ['a', 'button']) {
    for (const { attributes: a, after } of all(name)) {
      const inside = after.slice(0, after.search(new RegExp(`</${name}>`, 'i')));
      const words = inside.replace(/<[^>]*>/g, '').trim() || /\balt="[^"]+"/.test(inside);
      if (!words && !a['aria-label'] && !a['aria-labelledby']) error(page, `A ${name} has no name: ${a.href ?? a.class ?? ''}`);
    }
  }

  const links = tags.flatMap(({ name, attributes: a }) => [
    ...(name === 'a' || name === 'link' ? [a.href] : []),
    a.src,
    ...(a.srcset ?? '').split(/,\s+/).map((part) => part.trim().split(/\s+/)[0]),
  ]).filter(Boolean);
  for (const link of new Set(links)) {
    if (/^(https?:|\/\/|mailto:|tel:|data:)/.test(link)) continue;
    const url = new URL(link, `http://site${address}`);
    const target = fileFor(url.pathname);
    if (!target) error(page, `Broken link: ${link}`);
    else if (url.hash.length > 1 && pages.has(target)) {
      const id = decodeURIComponent(url.hash.slice(1));
      if (!pages.get(target).tags.some(({ attributes }) => attributes.id === id)) error(page, `No element has the id in ${link}`);
    }
  }
  const outside = tags
    .filter(({ name, attributes: a }) => ['script', 'img', 'iframe'].includes(name) || (name === 'link' && /stylesheet|preload|icon/.test(a.rel)))
    .map(({ attributes: a }) => a.src ?? a.href)
    .filter((link) => /^(https?:)?\/\//.test(link ?? ''));
  if (outside.length) warn(page, `Loads from other sites: ${[...new Set(outside)].join(', ')}`);
}

console.log('Files in the build (gzip matters for text only):');
const kinds = { HTML: ['.html'], CSS: ['.css'], JavaScript: ['.js', '.mjs'], Fonts: ['.woff2', '.woff'], Images: ['.webp', '.avif', '.png', '.jpg', '.jpeg', '.svg', '.gif'] };
for (const [kind, extensions] of Object.entries(kinds)) {
  const bodies = await Promise.all(files.filter((file) => extensions.includes(extname(file))).map((file) => readFile(file)));
  const size = bodies.reduce((sum, body) => sum + body.length, 0);
  const small = bodies.reduce((sum, body) => sum + gzipSync(body).length, 0);
  console.log(`  ${kind}: ${bodies.length} files, ${kb(size)}${['Fonts', 'Images'].includes(kind) ? '' : `, ${kb(small)} gzipped`}`);
  if (kind === 'JavaScript' && small > 30 * 1024) warn('build', `JavaScript is ${kb(small)} gzipped, over the 30 KB budget.`);
  if (kind === 'CSS' && small > 15 * 1024) warn('build', `CSS is ${kb(small)} gzipped, over the 15 KB budget.`);
}

if (live) {
  try {
    const response = await fetch(live, { signal: AbortSignal.timeout(15000) });
    if (!response.ok) error('live', `${live} answered ${response.status}.`);
    const headers = response.headers;
    if (!headers.get('content-encoding')) warn('live', 'HTML is sent without compression.');
    if (!headers.get('strict-transport-security')) warn('live', 'No Strict-Transport-Security header.');
    if (headers.get('x-content-type-options') !== 'nosniff') warn('live', 'No X-Content-Type-Options: nosniff header.');
    if (!headers.get('content-security-policy')) warn('live', 'No Content-Security-Policy header.');
    if (!headers.get('referrer-policy')) warn('live', 'No Referrer-Policy header.');
    const missing = await fetch(new URL('/a-page-that-does-not-exist', live), { signal: AbortSignal.timeout(15000) });
    if (missing.status !== 404) warn('live', `A missing page answers ${missing.status} instead of 404.`);
    for (const name of ['robots.txt', 'sitemap.xml', 'sitemap-index.xml']) {
      const { status } = await fetch(new URL(`/${name}`, live), { signal: AbortSignal.timeout(15000) });
      console.log(`  Live /${name}: ${status}`);
    }
  } catch (problem) {
    error('live', `Could not check ${live}: ${problem.message}`);
  }
}

const errors = found.filter(({ level }) => level === 'error').length;
console.log(`\n${pages.size} pages, ${errors} errors, ${found.length - errors} warnings`);
for (const { level, where, text } of found.sort((a, b) => a.level.localeCompare(b.level))) console.log(`  ${level}  ${where}  ${text}`);
process.exitCode = errors ? 1 : 0;
