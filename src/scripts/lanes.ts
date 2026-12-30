/**
 * Lanes of giant words that steer around a dot, the way Saigon's traffic steers around someone
 * crossing. In the first screen the dot is the visitor: it follows the pointer, and otherwise
 * crosses the lanes by itself and as the page scrolls. Around a button, the dot is that button.
 * Scrolling is never changed.
 */

interface Glyph {
  /** Empty for the pill between words. */
  char: string;
  /** Middle of the letter, measured from the start of its lane. */
  x: number;
}

interface Lane {
  glyphs: Glyph[];
  /** How far the words run before they repeat. */
  length: number;
  y: number;
  /** Pixels a second. Negative runs left. */
  speed: number;
  offset: number;
  /** Which way the lane bends around the dot: from -1 (above) to 1 (below). */
  side: number;
  /** How far past the lane the dot must be to send it outwards. Outer lanes have less room there. */
  lean: number;
}

const DOT = '#d9f28b';
const DOT_TEXT = '#16382d';
/** Letters sit closer together than the font sets them, as a share of their size. */
const TRACKING = -0.045;
const PILL = { width: 0.82, height: 0.3, gap: 0.26 };
/** Where the dot crosses, as a share of the width and of the window's height. */
const START = { x: 0.6, y: 0.5 };

const still = matchMedia('(prefers-reduced-motion: reduce)');
let stopped = still.matches;

class Lanes {
  visible = false;
  private context: CanvasRenderingContext2D;
  private button: HTMLElement | null;
  private words: HTMLElement;
  private lanes: Lane[] = [];
  private width = 0;
  private height = 0;
  private size = 0;
  /** Room the canvas has above and below for letters that bend out of their lane. */
  private bleed = 0;
  private family = '';
  private color = '';
  private pill = '';
  private x = 0;
  private y = 0;
  private radius = 0;
  private pointer: { x: number; y: number } | null = null;
  private pull = { x: 0, y: 0 };
  private time = 0;

  constructor(
    readonly element: HTMLElement,
    private canvas: HTMLCanvasElement,
  ) {
    this.context = canvas.getContext('2d')!;
    this.words = canvas.parentElement!;
    this.button = element.querySelector('a, button');
    const follow = (event: PointerEvent) => {
      const box = element.getBoundingClientRect();
      this.pointer = { x: event.clientX - box.left, y: event.clientY - box.top };
    };
    element.addEventListener('pointermove', follow);
    element.addEventListener('pointerdown', follow);
    for (const end of ['pointerleave', 'pointerup', 'pointercancel'] as const) {
      element.addEventListener(end, (event) => {
        if (end === 'pointerleave' || event.pointerType !== 'mouse') this.pointer = null;
      });
    }
  }

  /** Read the words, their size and their colours from the page. */
  measure() {
    const c = this.context;
    const rows = [...this.words.querySelectorAll<HTMLElement>('.lane')].filter((row) => row.offsetHeight);
    const style = getComputedStyle(rows[0]);
    const density = Math.min(devicePixelRatio, 2);
    this.width = this.words.clientWidth;
    this.height = this.words.clientHeight;
    this.canvas.width = this.width * density;
    this.size = parseFloat(style.fontSize);
    this.bleed = -this.canvas.offsetTop;
    this.canvas.height = this.canvas.offsetHeight * density;
    c.setTransform(density, 0, 0, density, 0, this.bleed * density);
    this.family = style.fontFamily;
    this.color = style.color;
    this.pill = getComputedStyle(rows[0].querySelector('i')!).backgroundColor;
    this.radius = Math.max(26, Math.min(46, this.size * 0.24));
    c.font = `600 ${this.size}px ${this.family}`;

    this.lanes = rows.map((row, i) => {
      const glyphs: Glyph[] = [];
      let start = 0;
      for (const node of row.childNodes) {
        const text = node.nodeType === Node.TEXT_NODE ? node.textContent!.trim() : '';
        if (text) {
          [...text].forEach((char, n) => {
            const before = text.slice(0, n);
            const width = c.measureText(char).width;
            // Measuring with the letters before it keeps the font's own kerning.
            const left = c.measureText(before + char).width - width + n * TRACKING * this.size;
            if (char !== ' ') glyphs.push({ char, x: start + left + width / 2 });
          });
          start += c.measureText(text).width + (text.length - 1) * TRACKING * this.size;
        } else if (node.nodeName === 'I') {
          glyphs.push({ char: '', x: start + (PILL.gap + PILL.width / 2) * this.size });
          start += (PILL.gap * 2 + PILL.width) * this.size;
        }
      }
      const y = row.offsetTop + row.offsetHeight / 2;
      // Vietnam drives on the right, so the far half runs left.
      const way = i < rows.length / 2 ? -1 : 1;
      return {
        glyphs,
        length: start,
        y,
        speed: way * this.size * (0.34 + ((i * 3) % 4) * 0.06),
        offset: this.lanes[i]?.offset ?? 0,
        side: this.lanes[i]?.side ?? 1,
        lean: rows.length < 3 ? 0 : i === 0 ? 0.3 : i === rows.length - 1 ? -0.3 : 0,
      };
    });
    this.pointer = null;
    this.place(0, true);
    for (const lane of this.lanes) lane.side = this.y - lane.y > lane.lean * this.size ? -1 : 1;
    this.draw();
    this.element.classList.add('on');
  }

  /** Move the dot towards where it should be. */
  private place(seconds: number, jump = still.matches) {
    const ease = (rate: number) => (jump ? 1 : 1 - Math.exp(-seconds * rate));
    if (this.button) {
      const { offsetLeft, offsetTop, offsetWidth } = this.button;
      const home = { x: offsetLeft + offsetWidth / 2, y: offsetTop + offsetWidth / 2 };
      const reach = { x: (this.pointer?.x ?? home.x) - home.x, y: (this.pointer?.y ?? home.y) - home.y };
      const near = Math.hypot(reach.x, reach.y) < offsetWidth * 1.6 && !still.matches ? 0.28 : 0;
      this.pull.x += (reach.x * near - this.pull.x) * ease(6);
      this.pull.y += (reach.y * near - this.pull.y) * ease(6);
      this.button.style.translate = `${this.pull.x.toFixed(1)}px ${this.pull.y.toFixed(1)}px`;
      this.radius = offsetWidth / 2;
      this.x = home.x + this.pull.x;
      this.y = home.y + this.pull.y;
      return;
    }
    let x = this.width * START.x;
    let y = innerHeight * START.y - this.element.getBoundingClientRect().top;
    if (!stopped) {
      x += Math.sin(this.time * 0.37) * this.width * 0.16;
      y += Math.sin(this.time * 0.6) * this.height * 0.34;
    }
    if (this.pointer) ({ x, y } = this.pointer);
    y = Math.max(this.radius * 1.15, Math.min(this.height - this.radius * 1.15, y));
    this.x += (x - this.x) * ease(3.2);
    this.y += (y - this.y) * ease(3.2);
  }

  step(seconds: number) {
    const { x, y } = this;
    if (!stopped) this.time += seconds;
    this.place(seconds);
    let turning = false;
    for (const lane of this.lanes) {
      if (!stopped) lane.offset += lane.speed * seconds;
      // Change sides only once the dot is clearly past the lane, and never in one jump.
      const past = this.y - lane.y - lane.lean * this.size;
      const side = Math.abs(past) < this.size * 0.07 ? Math.sign(lane.side) || 1 : past > 0 ? -1 : 1;
      if (Math.abs(side - lane.side) > 0.01) turning = true;
      lane.side += (side - lane.side) * (still.matches ? 1 : 1 - Math.exp(-seconds * 9));
    }
    if (!stopped || turning || Math.hypot(this.x - x, this.y - y) > 0.05) this.draw();
  }

  /** How far a lane bends at a point, and how much its letters shrink to squeeze past. */
  private bend(lane: Lane, x: number) {
    const near = Math.exp(-(((x - this.x) / (this.radius * 1.5 + this.size * 0.55)) ** 2));
    const gap = Math.abs(lane.y - this.y);
    const room = this.radius + this.size * (this.button ? 0.2 : 0.3);
    const close = Math.exp(-((gap / this.size) ** 2));
    return {
      y: lane.y + lane.side * (Math.sqrt(gap * gap + room * room * near) - gap),
      scale: 1 - 0.46 * near * close,
    };
  }

  private draw() {
    const c = this.context;
    c.clearRect(0, -this.bleed, this.width, this.height + this.bleed * 2);
    c.textAlign = 'center';
    c.font = `600 ${this.size}px ${this.family}`;
    for (const lane of this.lanes) {
      const from = -this.size;
      for (const glyph of lane.glyphs) {
        let x = (glyph.x + lane.offset - from) % lane.length;
        if (x < 0) x += lane.length;
        for (x += from; x < this.width + this.size; x += lane.length) {
          const { y, scale } = this.bend(lane, x);
          c.save();
          c.translate(x, y);
          c.rotate(Math.atan2(this.bend(lane, x + 4).y - y, 4) * 0.8);
          c.scale(scale, scale);
          if (glyph.char) {
            c.fillStyle = this.color;
            c.fillText(glyph.char, 0, this.size * 0.35);
          } else {
            const width = PILL.width * this.size;
            const height = PILL.height * this.size;
            c.fillStyle = this.pill;
            c.beginPath();
            c.roundRect(-width / 2, -height / 2, width, height, height / 2);
            c.fill();
          }
          c.restore();
        }
      }
    }
    if (this.button) return;
    c.fillStyle = DOT;
    c.beginPath();
    c.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = DOT_TEXT;
    c.font = `600 ${this.radius * 0.6}px ${this.family}`;
    c.fillText('You', this.x, this.y + this.radius * 0.21);
  }
}

const all = new Map<Element, Lanes>();
let last = 0;
let running = false;

function tick(now: number) {
  const seconds = Math.max(0, Math.min(0.04, (now - last) / 1000));
  last = now;
  running = false;
  for (const lanes of all.values()) {
    if (!lanes.visible) continue;
    lanes.step(seconds);
    running = true;
  }
  if (running) requestAnimationFrame(tick);
}

const sizes = new ResizeObserver((entries) => {
  for (const { target } of entries) all.get(target)?.measure();
});
// Lanes off the screen cost nothing: the loop ends when none is in view.
const sight = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) all.get(target)!.visible = isIntersecting;
  if (running) return;
  running = true;
  last = performance.now();
  requestAnimationFrame(tick);
});

// The letters are measured, so the font has to be there first.
document.fonts.load('600 100px "Onest Variable"').finally(() => {
  for (const element of document.querySelectorAll<HTMLElement>('.lanes')) {
    const canvas = element.querySelector('canvas');
    if (!canvas) continue;
    all.set(element, new Lanes(element, canvas));
    sizes.observe(element);
    sight.observe(element);
  }
});

const button = document.querySelector<HTMLButtonElement>('.stop');
const label = () => {
  if (button) button.textContent = stopped ? 'Start the letters' : 'Stop the letters';
};
if (button) {
  label();
  button.hidden = false;
  button.addEventListener('click', () => {
    stopped = !stopped;
    label();
  });
}
still.addEventListener('change', () => {
  stopped = still.matches;
  label();
});
