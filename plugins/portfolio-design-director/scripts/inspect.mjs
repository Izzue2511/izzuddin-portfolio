#!/usr/bin/env node
// Screenshots and measures a page in Chrome or Edge. Needs Node 22+, installs nothing.
// Usage: node inspect.mjs <url> <output-folder>      CHROME_PATH overrides the browser.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const [url, out] = process.argv.slice(2);
if (!url || !/^https?:\/\//.test(url) || !out) {
  console.error('Usage: node inspect.mjs <http(s) url> <output-folder>');
  process.exit(2);
}

const views = [
  { name: 'desktop-light', width: 1440, height: 900, scheme: 'light' },
  { name: 'desktop-dark', width: 1440, height: 900, scheme: 'dark' },
  { name: 'tablet-light', width: 820, height: 1180, scheme: 'light' },
  { name: 'phone-light', width: 390, height: 844, scheme: 'light', mobile: true },
  { name: 'phone-dark', width: 390, height: 844, scheme: 'dark', mobile: true },
  { name: 'phone-small-reduced-motion', width: 320, height: 640, scheme: 'light', mobile: true, reduce: true },
];

const env = process.env;
const browser = [
  env.CHROME_PATH,
  ...[env.PROGRAMFILES, env['PROGRAMFILES(X86)'], env.LOCALAPPDATA]
    .filter(Boolean)
    .flatMap((dir) => [join(dir, 'Google/Chrome/Application/chrome.exe'), join(dir, 'Microsoft/Edge/Application/msedge.exe')]),
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].find((path) => path && existsSync(path));
if (!browser) {
  console.error('No Chrome or Edge found. Set CHROME_PATH to the browser program.');
  process.exit(1);
}

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

// Runs before the page's own code, so nothing is missed.
const observe = `
  window.__seen = { lcp: 0, element: '', cls: 0 };
  new PerformanceObserver((list) => { for (const e of list.getEntries()) {
    __seen.lcp = Math.round(e.startTime);
    __seen.element = e.element ? e.element.tagName.toLowerCase() : '';
  } }).observe({ type: 'largest-contentful-paint', buffered: true });
  new PerformanceObserver((list) => { for (const e of list.getEntries())
    if (!e.hadRecentInput) __seen.cls += e.value;
  }).observe({ type: 'layout-shift', buffered: true });`;

const measure = `(() => {
  const seen = { ...__seen };
  const wide = document.documentElement.clientWidth;
  const label = (el) => (el.innerText || el.getAttribute('aria-label') || el.tagName).trim().slice(0, 50);
  const files = [...performance.getEntriesByType('navigation'), ...performance.getEntriesByType('resource')];
  return {
    lcpMs: seen.lcp, lcpElement: seen.element, layoutShift: +seen.cls.toFixed(3),
    transferredKB: Math.round(files.reduce((sum, f) => sum + (f.transferSize || 0), 0) / 1024),
    requests: files.length,
    scripts: document.scripts.length,
    pageHeight: document.documentElement.scrollHeight,
    sidewaysScrollPx: Math.max(0, document.documentElement.scrollWidth - wide),
    smallTapTargets: [...document.querySelectorAll('a[href], button')].filter((el) => {
      const box = el.getBoundingClientRect();
      return box.width && (box.height < 24 || box.width < 24) && box.right > 0;
    }).map((el) => { const b = el.getBoundingClientRect(); return label(el) + ' (' + Math.round(b.width) + 'x' + Math.round(b.height) + ')'; }),
    imagesWithoutAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).map((i) => i.currentSrc),
    brokenImages: [...document.images].filter((i) => i.complete && !i.naturalWidth).map((i) => i.currentSrc),
    headings: [...document.querySelectorAll('h1,h2,h3,h4')].map((h) => h.tagName + ' ' + label(h)),
    fonts: [...new Set([...document.querySelectorAll('h1,h2,p,a')].map((el) => getComputedStyle(el).fontFamily.split(',')[0]))],
  };
})()`;

const walk = `(async () => {
  document.documentElement.style.scrollBehavior = 'auto';
  for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight / 2) {
    scrollTo(0, y); await new Promise((r) => setTimeout(r, 120));
  }
  scrollTo(0, 0); await new Promise((r) => setTimeout(r, 400));
})()`;

class Page {
  #id = 0;
  #waiting = new Map();
  #events = new Map();
  constructor(socket) {
    this.socket = socket;
    socket.onmessage = ({ data }) => {
      const message = JSON.parse(data);
      if (message.method) return this.#events.get(message.method)?.(message.params);
      const call = this.#waiting.get(message.id);
      this.#waiting.delete(message.id);
      if (message.error) call?.reject(new Error(message.error.message));
      else call?.done(message.result);
    };
    socket.onclose = () => {
      for (const { reject } of this.#waiting.values()) reject(new Error('The browser closed early.'));
    };
  }
  send(method, params = {}) {
    return new Promise((done, reject) => {
      const id = ++this.#id;
      this.#waiting.set(id, { done, reject });
      this.socket.send(JSON.stringify({ id, method, params }));
    });
  }
  once(method) {
    return new Promise((done) => this.#events.set(method, done));
  }
  async run(expression) {
    const { result, exceptionDetails } = await this.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
    return result.value;
  }
}

/** Loads and times one view, and returns the slower scrolling and screenshot work to run later. */
async function load(port, view, folder) {
  const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((done, reject) => { socket.onopen = done; socket.onerror = () => reject(new Error('Could not reach the browser.')); });
  const page = new Page(socket);
  await page.send('Page.enable');
  await page.send('Network.enable');
  await page.send('Network.setCacheDisabled', { cacheDisabled: true });
  await page.send('Emulation.setDeviceMetricsOverride', { width: view.width, height: view.height, deviceScaleFactor: 1, mobile: !!view.mobile });
  await page.send('Emulation.setEmulatedMedia', {
    features: [
      { name: 'prefers-color-scheme', value: view.scheme },
      { name: 'prefers-reduced-motion', value: view.reduce ? 'reduce' : 'no-preference' },
    ],
  });
  await page.send('Page.addScriptToEvaluateOnNewDocument', { source: observe });
  const loaded = page.once('Page.loadEventFired');
  const { errorText } = await page.send('Page.navigate', { url });
  if (errorText) throw new Error(`Could not open ${url}: ${errorText}`);
  await Promise.race([loaded, sleep(20000)]);
  await page.run('document.fonts.ready.then(() => 1)');
  await sleep(700);

  const shoot = async (name, options = {}) => {
    const { data } = await page.send('Page.captureScreenshot', { format: 'png', ...options });
    const file = join(folder, `${name}.png`);
    await writeFile(file, Buffer.from(data, 'base64'));
    return file;
  };
  const screenshots = [await shoot(`${view.name}-first-screen`)];
  const facts = await page.run(measure);
  return async () => {
    // Hidden tabs don't load lazy images, so show this one first.
    await page.send('Page.bringToFront');
    await page.run(walk); // Loads lazy images and triggers scroll effects.
    const after = await page.run(measure);
    // Split long pages so that each picture stays readable.
    const step = view.height * 2;
    for (let y = 0, part = 1; y < after.pageHeight; y += step, part++) {
      screenshots.push(await shoot(`${view.name}-part-${part}`, {
        captureBeyondViewport: true,
        clip: { x: 0, y, width: view.width, height: Math.min(step, after.pageHeight - y), scale: 1 },
      }));
    }
    socket.close();
    await fetch(`http://127.0.0.1:${port}/json/close/${target.id}`);
    return {
      view: view.name, size: `${view.width}x${view.height}`, ...after,
      lcpMs: facts.lcpMs, lcpElement: facts.lcpElement, firstLoadKB: facts.transferredKB, screenshots,
    };
  };
}

const folder = resolve(out);
await mkdir(folder, { recursive: true });
const profile = await mkdtemp(join(tmpdir(), 'portfolio-inspect-'));
const child = spawn(browser, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const exited = new Promise((done) => { child.once('exit', done); child.once('error', done); });

try {
  let port;
  for (let i = 0; i < 100 && !port; i++) {
    await sleep(100);
    port = (await readFile(join(profile, 'DevToolsActivePort'), 'utf8').catch(() => '')).split('\n')[0];
  }
  if (!port) throw new Error('The browser did not start.');
  // Load one at a time so the timings are fair, then scroll and capture each in turn.
  const finish = [];
  for (const view of views) finish.push(await load(port, view, folder));
  const results = [];
  for (const run of finish) results.push(await run());
  const report = { url, checkedAt: new Date().toISOString(), note: 'Lab timings on this computer, without throttling.', results };
  await writeFile(join(folder, 'report.json'), JSON.stringify(report, null, 2));
  for (const r of results) {
    console.log(`${r.view} ${r.size}: LCP ${r.lcpMs} ms, shift ${r.layoutShift}, ${r.firstLoadKB} KB first load, ${r.transferredKB} KB in all, sideways ${r.sidewaysScrollPx}px, small targets ${r.smallTapTargets.length}`);
    for (const file of r.screenshots) console.log(`  ${file}`);
  }
  console.log(`Report: ${join(folder, 'report.json')}`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  child.kill();
  await Promise.race([exited, sleep(5000)]);
  await rm(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }).catch(() => {});
}
