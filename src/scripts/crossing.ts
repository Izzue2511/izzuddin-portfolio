/** The street at full size. Scrolling walks the reader across, and the traffic and the words go around them. */
import { FLAT, GROW, joined, locate, OPEN, type Box } from './hand-over';

interface Rider {
  lane: number;
  way: 1 | -1;
  /** Which side of the reader they pass on. Decided from a distance and then kept. */
  side: 1 | -1;
  /** In dot sizes per second, so that small screens feel the same as large ones. */
  speed: number;
  /** How much of that speed they ride at. Less when the rider ahead is in the way. */
  pace: number;
  x: number;
  y: number;
  /** Where they want to be: in their lane, or out of it to make room. */
  aim: number;
  /** How far they lean into a turn, as an angle. */
  turn: number;
  load: Load;
  /** As red, green and blue. */
  colour: string;
  helmet: string;
  /** Where the rider has just been, newest last. */
  trail: { x: number; y: number }[];
}

/** Who or what rides along. All of them fit in the same space. */
type Load = 'none' | 'passenger' | 'parcel' | 'flowers' | 'hat';
const LOADS: Load[] = ['none', 'passenger', 'hat', 'parcel', 'none', 'passenger', 'flowers', 'none', 'hat', 'passenger', 'parcel'];
/** Lime rides one way and orange the other, in three shades each. */
const COLOURS = {
  '-1': ['217, 242, 139', '169, 219, 102', '240, 250, 205'],
  '1': ['255, 178, 92', '255, 138, 76', '255, 211, 150'],
};
const HELMETS = ['#ffffff', '#ffd25e', '#ffffff', '#ef5b43', '#9fd3ee'];

/** A scooter and its rider from above, riding to the right. It is 2.2 long and 0.9 wide. */
const scooter = (c: CanvasRenderingContext2D, { colour: shade, helmet, load }: Rider) => {
  const colour = `rgb(${shade})`;
  const shape = (fill: string, x: number, y: number, long: number, wide: number, round = Math.min(long, wide) / 2) => {
    c.fillStyle = fill;
    c.beginPath();
    c.roundRect(x, y - wide / 2, long, wide, round);
    c.fill();
  };
  // The light it throws ahead
  const beam = c.createLinearGradient(1, 0, 2.6, 0);
  beam.addColorStop(0, 'rgba(255, 255, 255, 0.34)');
  beam.addColorStop(1, 'rgba(255, 255, 255, 0)');
  c.fillStyle = beam;
  c.beginPath();
  c.moveTo(1, -0.09);
  c.lineTo(2.6, -0.46);
  c.lineTo(2.6, 0.46);
  c.lineTo(1, 0.09);
  c.fill();
  shape('#ffffff', -1.1, 0, 0.5, 0.2);
  shape('#ffffff', 0.7, 0, 0.4, 0.18);
  shape(colour, -0.95, 0, 0.95, 0.5, 0.2);
  shape(colour, -0.2, 0, 1.1, 0.34);
  shape(colour, 0.44, 0, 0.14, 0.9);
  // The rider: shoulders, arms and helmet
  c.strokeStyle = '#0c211a';
  c.lineWidth = 0.17;
  c.lineCap = c.lineJoin = 'round';
  c.beginPath();
  c.moveTo(0.44, -0.34);
  c.lineTo(-0.12, -0.33);
  c.lineTo(-0.12, 0.33);
  c.lineTo(0.44, 0.34);
  c.stroke();
  shape('#0c211a', -0.38, 0, 0.44, 0.74, 0.2);
  if (load === 'passenger') {
    shape('#37594c', -0.92, 0, 0.42, 0.7, 0.2);
    shape(HELMETS[(HELMETS.indexOf(helmet) + 1) % HELMETS.length], -0.88, 0, 0.44, 0.42);
  }
  if (load === 'parcel') {
    shape('#0c211a', -1.08, 0, 0.68, 0.82, 0.1);
    shape(helmet, -1.02, 0, 0.56, 0.7, 0.07);
    shape('#0c211a', -1.02, 0, 0.56, 0.1, 0);
  }
  if (load === 'flowers') {
    for (const [x, y, fill] of [[-1.12, -0.24, '#ff8fb1'], [-1.14, 0.18, '#ffd25e'], [-0.84, 0.28, '#ff8fb1'], [-0.8, -0.16, '#ffffff'], [-0.98, 0, '#ef5b43']] as const) shape(fill, x, y, 0.38, 0.38);
  }
  if (load === 'hat') {
    // A cone of palm leaf, lit from one side
    shape('#e9cf98', -0.48, 0, 0.78, 0.78);
    shape('#f8e8c2', -0.34, -0.06, 0.44, 0.44);
    shape('#c9a765', -0.16, 0, 0.13, 0.13);
  } else shape(helmet, -0.36, 0, 0.5, 0.46);
};

interface Letter {
  left: number;
  right: number;
  top: number;
  bottom: number;
  /** How far the left and right edges have moved to make room. */
  from: number;
  to: number;
  element: HTMLElement;
}

/** One line of the large words. */
interface Line {
  letters: Letter[];
  /** Where the reader can pass without breaking a word: before which letter, and at what x. */
  gaps: { before: number; x: number }[];
  /** The one they take. */
  gap: { before: number; x: number };
}

/** How many ride in each lane, where 1 is a normal street. It fills up on the way, so the last steps are the hardest. */
const BUSY = [0.45, 0.55, 0.7, 0.8, 0.9, 1, 1.1, 1.2];
/** Lanes in one direction. */
const SIDE = BUSY.length / 2;
const TRAIL = 26;
const STEP = 1 / 60;
/** How often at most the riders are moved off each other for one picture. */
const ROUNDS = 10;
/** How fast at most, in dot sizes per second: moved out of the way, and steering by themselves. */
const DART = 30;
const SWERVE = 11;
/** How fast at most the pointer steers the dot, in dot sizes per second. Any faster and nobody could go around it. */
const STEER = 20;
/** How far the large words keep from the middle of the dot, in dot sizes. */
const HOLE = 1.9;
/** How far the line through a scooter keeps from the middle of the dot, and from the same line in another scooter. */
const CLEAR = 1.72;
const APART = 1.2;
/** From how far away a rider makes room, in dot sizes. */
const REACH = 5.6;
/** A scooter is as good as three circles in a row. These are their places along it. */
const CIRCLES = [-0.65, 0, 0.65];
/** How high the phone's status bar is, in its own letter size. */
const BAR = 2.7;
const calmly = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (value: number) => Math.min(1, Math.max(0, value));

const mix = (a: Box, b: Box, share: number) =>
  Object.fromEntries(Object.entries(a).map(([side, value]) => [side, value + (b[side as keyof Box] - value) * share])) as unknown as Box;
const FULL: Box = { top: 0, right: 0, bottom: 0, left: 0, round: 0 };

const section = document.querySelector<HTMLElement>('.crossing');
const stage = document.querySelector<HTMLElement>('.stage');
if (section && stage) {
  const scene = section.querySelector<HTMLElement>('.scene')!;
  const road = section.querySelector<HTMLElement>('.road')!;
  const canvas = section.querySelector('canvas')!;
  const button = section.querySelector('button')!;
  const you = section.querySelector<HTMLElement>('.you')!;
  const heading = section.querySelector('h2')!;
  const island = section.querySelector<HTMLElement>('.island')!;
  const c = canvas.getContext('2d')!;

  let playing = !calmly.matches;
  let riders: Rider[] = [];
  let steps: { x: number; y: number }[] = [];
  const dot = { x: 0, y: 0 };
  /** Where the pointer wants the dot, from 0 to 1 across the road. */
  let steer = 0.5;
  let walked = 0.5;
  /** How small the phone still is, from 1 to 0 when the street fills the screen. */
  let small = 0;
  /** The phone's screen, where the street starts, and what it opens from there. */
  let start: ReturnType<typeof locate> = null;
  /** How much of the window the street has. */
  let shown = FULL;
  /** How much of the phone's status bar is there, and the letter size in it. */
  let bar = 0;
  let em = 16;
  let [width, height, kerb, median, size] = [0, 0, 0, 0, 0];
  let [frame, last, sampled, settled] = [0, 0, 0, 0];
  /** The space between the words on each pavement: where the reader sets off, and where they arrive. */
  let doors = [
    [0, 0],
    [0, 0],
  ];
  /** How much of the walk it takes to be past the words on the first pavement. */
  let past = 0.07;
  let lines: Line[] = [];

  /** The top and bottom of the road in one direction. */
  const bounds = (lane: number) => (lane < SIDE ? [kerb, (height - median) / 2] : [(height + median) / 2, height - kerb]);
  const middle = (lane: number) => {
    const [top, bottom] = bounds(lane);
    return top + ((bottom - top) / SIDE) * ((lane % SIDE) + 0.5);
  };
  /** Decides where everyone wants to be: in their lane, or as far out of it as the reader needs. */
  const plan = () => {
    const room = size * 2.45;
    const gap = size * 1.5;
    const rows = (space: number) => (space < 0 ? 0 : Math.floor(space / gap) + 1);
    for (const start of [0, SIDE]) {
      const [top, bottom] = bounds(start).map((edge, i) => edge + size * (i ? -0.65 : 0.65));
      // How many lanes pass above the reader. Nobody rides on the pavement or on the words.
      let above = 0;
      while (above < SIDE && middle(start + above) < dot.y) above++;
      above = Math.max(SIDE - rows(bottom - dot.y - room), Math.min(above, rows(dot.y - room - top)));
      const near: Rider[] = [];
      for (const rider of riders) {
        if (rider.lane < start || rider.lane >= start + SIDE) continue;
        const lane = rider.lane - start;
        const ahead = ((rider.x - dot.x) * rider.way) / size;
        const full = rider.side < 0 ? !above : above === SIDE;
        if (Math.abs(ahead) > 8 || (full && Math.abs(ahead) > 3)) rider.side = lane < above ? -1 : 1;
        else if (Math.abs(ahead) < 2.5 && Math.abs(rider.y - dot.y) > size) rider.side = rider.y < dot.y ? -1 : 1;
        const base = middle(rider.lane);
        const rank = Math.max(0, rider.side < 0 ? above - 1 - lane : lane - above);
        const clear = dot.y + rider.side * (room + rank * gap);
        const wide = rider.side < 0 ? Math.max(top, Math.min(base, clear)) : Math.min(bottom, Math.max(base, clear));
        rider.aim = base + (wide - base) * Math.exp(-(((ahead + 0.6) / REACH) ** 2));
        if (Math.abs(ahead) < 14) near.push(rider);
      }
      // Side by side they keep apart from each other as well.
      near.sort((a, b) => a.aim - b.aim || a.lane - b.lane);
      for (let round = 0; round < 6; round++) {
        near.forEach((upper, i) => {
          for (const lower of near.slice(i + 1)) {
            const short = gap - (lower.aim - upper.aim);
            if (short <= 0 || Math.abs(upper.x - lower.x) > size * 4) continue;
            upper.aim = Math.max(top, upper.aim - short / 2);
            lower.aim = Math.min(bottom, lower.aim + short / 2);
          }
        });
      }
      // Where there's no room to be side by side, the one behind holds back.
      for (const rider of near) {
        let pace = 1;
        for (const other of near) {
          const lead = ((other.x - rider.x) * rider.way) / size;
          if (other === rider || lead < 0 || lead > 4.6 || Math.min(Math.abs(other.y - rider.y), Math.abs(other.aim - rider.aim)) > size * 1.7) continue;
          pace = Math.min(pace, (other.speed / rider.speed) * (0.4 + 0.6 * clamp((lead - 2.8) / 1.8)));
        }
        rider.pace += (pace - rider.pace) * 0.12;
      }
    }
  };

  /**
   * Moves riders off each other and off the reader. Going sideways comes first. Where the pavement or the words are
   * in the way of that, they make room along the road instead, the one in front forwards and the other one back.
   */
  const untangle = (seconds: number) => {
    const places = riders.map(({ x, y }) => [x, y]);
    const [clear, apart] = [size * CLEAR, size * APART];
    const edges = [0, SIDE].map((lane) => bounds(lane).map((edge, side) => edge + size * (side ? -0.65 : 0.65)));
    const keep = (rider: Rider, y: number) => {
      const [top, bottom] = edges[rider.lane < SIDE ? 0 : 1];
      return Math.min(bottom, Math.max(top, y));
    };
    for (let round = 0; round < ROUNDS; round++) {
      let calm = true;
      for (let i = 0; i < riders.length; i++) {
        const one = riders[i];
        for (let j = i + 1; j < riders.length; j++) {
          const two = riders[j];
          if (one.way !== two.way || Math.abs(one.x - two.x) > size * 2.4 || Math.abs(one.y - two.y) > size * 2) continue;
          let [near, offX, offY] = [apart, 0, 0];
          for (const a of CIRCLES) {
            for (const b of CIRCLES) {
              const x = two.x - one.x + (b * Math.cos(two.turn) - a * Math.cos(one.turn)) * size;
              const y = two.y - one.y + (b * Math.sin(two.turn) - a * Math.sin(one.turn)) * size;
              const distance = Math.hypot(x, y);
              if (distance < near) [near, offX, offY] = [distance, x, y];
            }
          }
          if (near > apart - 0.5) continue;
          calm = false;
          const push = ((apart - near) / 2) * (near ? offY / near : 1);
          const before = two.y - one.y;
          one.y = keep(one, one.y - push);
          two.y = keep(two, two.y + push);
          const left = offY + two.y - one.y - before;
          const front = two.x > one.x ? 1 : -1;
          const along = Math.max(0, Math.sqrt(Math.max(0, apart ** 2 - left ** 2)) - offX * front) / 2;
          one.x -= along * front;
          two.x += along * front;
        }
      }
      for (const rider of riders) {
        if (Math.abs(rider.x - dot.x) > size * 3) continue;
        let [near, offX, offY] = [clear, 0, 0];
        for (const a of CIRCLES) {
          const x = rider.x - dot.x + a * Math.cos(rider.turn) * size;
          const y = rider.y - dot.y + a * Math.sin(rider.turn) * size;
          const distance = Math.hypot(x, y);
          if (distance < near) [near, offX, offY] = [distance, x, y];
        }
        if (near > clear - 0.5) continue;
        calm = false;
        const before = rider.y;
        rider.y = keep(rider, rider.y + (clear - near) * (near ? offY / near : 1));
        const left = offY + rider.y - before;
        const front = rider.x > dot.x ? 1 : -1;
        rider.x += Math.max(0, Math.sqrt(Math.max(0, clear ** 2 - left ** 2)) - offX * front) * front;
      }
      if (calm) break;
    }
    // Quick, but never a jump.
    const most = size * DART * seconds;
    riders.forEach((rider, i) => {
      const [x, y] = places[i];
      const far = Math.hypot(rider.x - x, rider.y - y);
      if (far <= most) return;
      rider.x = x + ((rider.x - x) * most) / far;
      rider.y = y + ((rider.y - y) * most) / far;
    });
  };

  /** Each letter on its own, so that the words can open where the reader walks. Read aloud, they stay whole. */
  const letters: Letter[] = [];
  const split = (parent: Node) => {
    for (const node of [...parent.childNodes]) {
      if (!(node instanceof Text)) {
        split(node);
        continue;
      }
      const parts = node.data.split(/(\s+)/).map((part) => {
        if (!part.trim()) return part;
        const word = document.createElement('span');
        word.className = 'word';
        for (const character of part) {
          const element = document.createElement('span');
          element.className = 'letter';
          element.textContent = character;
          letters.push({ left: 0, right: 0, top: 0, bottom: 0, from: 0, to: 0, element });
          word.append(element);
        }
        return word;
      });
      node.replaceWith(...parts);
    }
  };
  heading.setAttribute('aria-label', heading.textContent!.trim());
  split(island);
  for (const part of heading.children) part.setAttribute('aria-hidden', 'true');

  /** Finds the lines, and the places between their words. Beside the first and last word counts too, where there's room. */
  const measure = () => {
    lines = [];
    for (const letter of letters) {
      const line = lines[lines.length - 1];
      if (line?.letters[0].top === letter.top) line.letters.push(letter);
      else lines.push({ letters: [letter], gaps: [], gap: { before: 0, x: 0 } });
    }
    const beside = size * (HOLE + 1.2);
    for (const line of lines) {
      const [first, end] = [line.letters[0], line.letters[line.letters.length - 1]];
      if (first.left > beside) line.gaps.push({ before: 0, x: first.left - size * HOLE });
      line.letters.forEach((letter, i) => {
        const previous = line.letters[i - 1];
        if (previous && previous.element.parentElement !== letter.element.parentElement) line.gaps.push({ before: i, x: (previous.right + letter.left) / 2 });
      });
      if (width - end.right > beside || !line.gaps.length) line.gaps.push({ before: line.letters.length, x: end.right + size * HOLE });
    }
  };

  /** Opens the words at the reader. The letters beside the gap squeeze up, so that none of them overlap and none leave the page. */
  const part = (share: number) => {
    const reach = (letters[0].bottom - letters[0].top) * 2.4;
    const margin = Math.min(...lines.map(({ letters: line }) => Math.min(line[0].left, width - line[line.length - 1].right)));
    for (const { letters: line, gap } of lines) {
      const { top, bottom } = line[0];
      const off = Math.max(top - dot.y, dot.y - bottom, 0) / size;
      const open = clamp(2 - off / 1.1);
      line.forEach((letter, i) => {
        const way = i < gap.before ? -1 : 1;
        const edge = way < 0 ? line[gap.before - 1].right : (line[gap.before]?.left ?? 0);
        // The far end of the line can move only as far as the margin.
        const end = way < 0 ? line[0].left : line[line.length - 1].right;
        const spare = way < 0 ? end - margin : width - margin - end;
        const rest = Math.exp(-Math.abs(end - edge) / reach);
        const need = Math.min(reach * 0.55, spare + reach * 0.6 * (1 - rest), Math.max(0, size * HOLE + (dot.x - edge) * way)) * open;
        const least = Math.min(need * rest, spare);
        const shift = (x: number) => way * (least + ((need - least) * (Math.exp(-Math.abs(x - edge) / reach) - rest)) / (1 - rest));
        const from = letter.from + (shift(letter.left) - letter.from) * share;
        const to = letter.to + (shift(letter.right) - letter.to) * share;
        if (Math.abs(from) + Math.abs(to) + Math.abs(letter.from) + Math.abs(letter.to) < 0.1) return;
        letter.from = from;
        letter.to = to;
        const stretch = 1 + (to - from) / (letter.right - letter.left);
        letter.element.style.transform = `translateX(${from.toFixed(1)}px) scaleX(${stretch.toFixed(3)})`;
      });
    }
  };

  /** Reads the scroll position: the street opens on the phone, the phone grows into the street, then the dot walks. */
  const read = () => {
    const still = calmly.matches;
    const box = section.getBoundingClientRect();
    const gone = -box.top / innerHeight;
    const travel = box.height / innerHeight - 1;
    const wide = joined.matches;
    const flat = wide ? clamp(gone / FLAT + 1) : 0;
    const open = wide ? clamp(gone / OPEN) : 1;
    // On a small window the phone rises from below, and grows on the way.
    const grown = still ? 1 : wide ? clamp((gone - OPEN) / GROW) : clamp((gone + 0.55) / 0.85);
    const begin = wide ? OPEN + GROW : 0.3;
    walked = still ? 0.5 : clamp((gone - begin) / (travel - begin - 0.15));
    small = 1 - grown;

    stage.style.setProperty('--flat', flat.toFixed(4));
    stage.style.setProperty('--gone', (wide ? open : 0).toFixed(3));
    stage.classList.toggle('flat', flat > 0);
    stage.classList.toggle('handed', wide && grown > 0);
    if (wide && flat > 0) start ??= locate(width, height);
    const rest = { top: height * 0.08, bottom: height * 0.08, left: 0, right: 0, round: height * 0.054 };
    rest.left = rest.right = Math.max(width * 0.04, width / 2 - height * 0.193);
    const { screen, icon, rim } = (wide && start) || { screen: rest, icon: rest, rim: height * 0.0135 };
    // It opens the way an app does: out of its icon, fast at first.
    shown = open < 1 ? mix(icon, screen, 1 - (1 - open) ** 3) : mix(screen, FULL, grown);
    const { top, right, bottom, left, round } = shown;
    const set = (name: string, value: string) => scene.style.setProperty(name, value);
    const cut = (sides: number[], corner: number) => `inset(${sides.map((side) => `${side.toFixed(1)}px`).join(' ')} round ${corner.toFixed(1)}px)`;
    set('--clip', cut([top, right, bottom, left], round));
    set('--seen', clamp(open * 6).toFixed(3));
    set('--grown', grown.toFixed(4));
    set('--tilt', wide ? '0deg' : `${(small * 58).toFixed(2)}deg`);
    // Lying flat it looks shorter, which would leave a gap above it.
    set('--raise', wide ? '0px' : `${(small * height * -0.18).toFixed(1)}px`);
    // The phone keeps its clock and its battery until the street outgrows it.
    em = ((width - screen.left - screen.right) / 393) * 16;
    bar = clamp(open * 3 - 2) * clamp(1 - grown * 5);
    set('--bar', bar.toFixed(3));
    set('--em', `${em.toFixed(2)}px`);
    for (const [name, side] of [['--down', top], ['--in', left], ['--back', -right]] as const) set(name, `${side.toFixed(1)}px`);
    set('--fit', (1 - (left + right) / width).toFixed(4));
    set('--aside', `${((left - right) / 2).toFixed(1)}px`);
    // The phone around it, which takes the place of the one beside the list. Its edges are cut out rather than resized, because browsers count a box that resizes as the page jumping.
    const held = small > 0 && (!wide || grown > 0);
    scene.classList.toggle('held', held);
    if (held) {
      for (const [name, by] of [['--edge', 0], ['--ring', 1.5], ['--body', 4]] as const) {
        const sides = [shown.top, shown.right, shown.bottom, shown.left].map((side) => side - rim * small + by);
        set(name, cut(sides, Math.max(0, shown.round * 1.25 - by)));
      }
    }
    road.classList.toggle('open', open > 0);
    road.classList.toggle('made', walked > 0.95);
  };

  /** The nearest place to x that is between two edges, or halfway if there's no room between them. */
  const within = (x: number, [left, right]: number[]) => (left > right ? (left + right) / 2 : Math.min(right, Math.max(left, x)));

  /** Between which words the reader walks at this height, and how strongly that holds them there, from 0 to 1. */
  const between = (x: number, y: number) => {
    const [first, end] = [lines[0].letters[0], lines[lines.length - 1].letters[0]];
    const off = Math.max(first.top - y, y - end.bottom, 0) / size;
    // Chosen on the way there, and kept once the words have started to open.
    if (off > 2.4 || !lines[0].gap.x) {
      let near = x;
      for (const line of lines) {
        line.gap = line.gaps.reduce((best, gap) => (Math.abs(gap.x - near) < Math.abs(best.x - near) ? gap : best));
        near = line.gap.x;
      }
    }
    let at = lines[0].gap.x;
    lines.forEach(({ letters: [{ top, bottom }], gap }, i) => {
      const above = lines[i - 1]?.letters[0];
      if (!above) return;
      const from = (above.top + above.bottom) / 2;
      const down = clamp((y - from) / ((top + bottom) / 2 - from));
      at += (gap.x - at) * down * down * (3 - 2 * down);
    });
    return { at, hold: clamp((6 - off) / 3.4) };
  };

  /** Without a time, the dot is there at once. */
  const place = (seconds?: number) => {
    const share = seconds === undefined ? 1 : 1 - Math.exp(-seconds * 9);
    const room = size * 2;
    let x = room + steer * (width - room * 2);
    const y = Math.max(kerb / 2 + walked * (height - kerb), small && shown.top + bar * BAR * em + size);
    // The large words open between two of them, never in the middle of one, and leave a little room to steer.
    const { at, hold } = between(x, y);
    x += (at + Math.max(-1, Math.min(1, (x - at) / width)) * size * 0.8 - x) * hold;
    // There are words at both ends of each pavement, so the dot keeps between them until it's on the road.
    x += (within(x, doors[0]) - x) * (1 - clamp((walked - past) / 0.06));
    x += (within(x, doors[1]) - x) * (1 - clamp((1 - walked - 0.07) / 0.06));
    // While the street is still a phone, the dot stays inside its screen.
    x = within(x, [shown.left + size * 1.6, width - shown.right - size * 1.6]);
    const most = seconds === undefined ? Infinity : size * STEER * seconds;
    const step = Math.max(-most, Math.min(most, (x - dot.x) * share));
    // Nobody steps into a scooter that's right there. They wait for it to get around them.
    const blocked = (rider: Rider) => Math.abs(rider.y - dot.y) < size * CLEAR && Math.abs(rider.x - dot.x) < size * 2.6 && (rider.x - dot.x) * step > 0;
    dot.x += seconds !== undefined && riders.some(blocked) ? step * 0.15 : step;
    dot.y += (y - dot.y) * share;
  };

  const move = (seconds: number) => {
    place(seconds);
    const swerve = 1 - Math.exp(-seconds * 11);
    const aside = size * SWERVE * seconds;
    const beyond = size * 9;
    sampled += seconds;
    plan();
    part(1 - Math.exp(-seconds * 14));
    const sample = sampled >= STEP;
    if (sample) sampled %= STEP;
    for (const rider of riders) {
      if (playing) rider.x += rider.way * rider.speed * rider.pace * size * seconds;
      const across = (rider.aim - rider.y) * swerve;
      rider.y += Math.max(-aside, Math.min(aside, across));
      if (rider.way * (rider.x - width / 2) > width / 2 + beyond) {
        rider.x -= rider.way * (width + beyond * 2);
        rider.y = middle(rider.lane);
        rider.trail = [];
      }
    }
    untangle(seconds);
    for (const rider of riders) {
      const from = rider.trail[rider.trail.length - 4] ?? { x: rider.x - rider.way, y: rider.y };
      rider.turn = Math.max(-0.6, Math.min(0.6, Math.atan2(rider.y - from.y, Math.abs(rider.x - from.x) || 1))) * rider.way;
      if (!sample) continue;
      rider.trail.push({ x: rider.x, y: rider.y });
      if (rider.trail.length > TRAIL) rider.trail.shift();
      // The light left behind drifts smooth, so a sudden swerve leaves a curve and not a corner.
      for (let i = 1; i < rider.trail.length - 1; i++) rider.trail[i].y += ((rider.trail[i - 1].y + rider.trail[i + 1].y) / 2 - rider.trail[i].y) * 0.7;
    }
    // Footsteps, one side then the other. Walking back picks them up again.
    while (steps.length && steps[steps.length - 1].y > dot.y) steps.pop();
    const before = steps[steps.length - 1];
    if (!before || Math.hypot(dot.x - before.x, dot.y - before.y) > size * 0.95) steps.push({ ...dot });
  };

  const draw = () => {
    c.clearRect(0, 0, width, height);
    c.fillStyle = '#ffffff';
    const words = [(height - median) / 2 - size * 0.24, (height + median) / 2 + size * 0.24];
    c.globalAlpha = 0.5;
    steps.forEach((step, i) => {
      if (step.y > Math.min(dot.y - size * 0.9, height - kerb)) return;
      // None on the pavement, and none on the words.
      if (step.y < kerb || (step.y > words[0] && step.y < words[1])) return;
      c.beginPath();
      c.ellipse(step.x + (i % 2 ? 1 : -1) * size * 0.3, step.y, size * 0.13, size * 0.24, 0, 0, Math.PI * 2);
      c.fill();
    });
    c.globalAlpha = 1;

    const half = size * 0.45;
    // The lights get brighter with the crowd.
    const glow = (0.5 + walked * 0.3).toFixed(2);
    for (const rider of riders) {
      const { x, y, way, turn, trail, colour } = rider;
      const tail = trail[0];
      if (tail && Math.abs(x - tail.x) > 2) {
        const light = c.createLinearGradient(tail.x, 0, x, 0);
        light.addColorStop(0, `rgba(${colour}, 0)`);
        light.addColorStop(1, `rgba(${colour}, ${glow})`);
        c.fillStyle = light;
        c.beginPath();
        c.moveTo(tail.x, tail.y);
        trail.forEach((point, i) => c.lineTo(point.x, point.y - (half * i) / TRAIL));
        c.lineTo(x, y - half);
        c.lineTo(x, y + half);
        for (let i = trail.length - 1; i > 0; i--) c.lineTo(trail[i].x, trail[i].y + (half * i) / TRAIL);
        c.fill();
      }
      c.save();
      c.translate(x, y);
      c.rotate(turn);
      c.scale(way * size, size);
      scooter(c, rider);
      c.restore();
    }

    // While the street is still a phone, the whole dot has to be on its screen, however fast it opens.
    const scale = 1 - small * 0.55;
    const ring = size * 1.24 * scale;
    const x = small ? within(dot.x, [shown.left + ring, width - shown.right - ring]) : dot.x;
    const y = small ? within(dot.y, [shown.top + ring, height - shown.bottom - ring]) : dot.y;
    you.style.transform = `translate(${(x - size).toFixed(1)}px, ${(y - size).toFixed(1)}px) scale(${scale.toFixed(3)})`;
  };

  const tick = (now: number) => {
    frame = 0;
    const box = canvas.getBoundingClientRect();
    if (box.bottom < 0 || box.top > innerHeight) return;
    const seconds = Math.min(0.04, Math.max(0, (now - last) / 1000));
    last = now;
    move(seconds);
    draw();
    // With the traffic stopped, carry on only until everyone has made room.
    if (playing || now < settled) frame = requestAnimationFrame(tick);
  };
  const wake = () => {
    // Scrolled before the road has been measured: it's drawn as soon as it is.
    if (!lines.length) return;
    settled = performance.now() + 900;
    // With reduced motion the street stays still, unless the reader starts the traffic.
    if (!frame && (playing || !calmly.matches)) frame = requestAnimationFrame(tick);
  };

  /** Fills the road again, at its new size, and lets the traffic find its way before anyone sees it. */
  const fill = () => {
    // Enough pixels to look sharp, but never more than a phone or an old laptop can move.
    const density = Math.min(devicePixelRatio, 2, Math.sqrt(4_000_000 / (canvas.clientWidth * canvas.clientHeight)));
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * density;
    canvas.height = height * density;
    c.setTransform(density, 0, 0, density, 0, 0);
    kerb = section.querySelector<HTMLElement>('.kerb')!.offsetHeight;
    median = island.offsetHeight;
    size = Math.min(34, Math.max(17, Math.min(width, height) * 0.03));
    start = null;
    // The letters are measured at their full size and in their place.
    scene.style.setProperty('--fit', '1');
    scene.style.setProperty('--aside', '0px');
    scene.style.setProperty('--tilt', '0deg');
    scene.style.setProperty('--raise', '0px');
    for (const letter of letters) letter.element.style.transform = '';
    const corner = road.getBoundingClientRect();
    for (const letter of letters) {
      const box = letter.element.getBoundingClientRect();
      Object.assign(letter, { left: box.left - corner.left, right: box.right - corner.left, from: 0, to: 0 });
      // Letters on one line share its top, whichever typeface they are in.
      const line = letters.find((other) => Math.abs(other.top - (box.top - corner.top)) < box.height / 2 && other !== letter && other.bottom);
      letter.top = line?.top ?? box.top - corner.top;
      letter.bottom = line?.bottom ?? box.bottom - corner.top;
    }
    measure();
    you.style.fontSize = `${size / 1.4}px`;
    const edge = (selector: string, side: 'left' | 'right') => section.querySelector(selector)!.getBoundingClientRect()[side] - corner.left;
    const bottom = Math.max(...['.from', '.how'].map((selector) => section.querySelector(selector)!.getBoundingClientRect().bottom)) - corner.top;
    past = Math.max(0.07, (bottom + size * 1.2 - kerb / 2) / (height - kerb));
    doors = [
      [Math.max(edge('h2 .sign', 'right'), edge('.from', 'right')) + size * 1.2, edge('.how', 'left') - size * 1.2],
      [edge('.far .sign', 'right') + size * 1.2, edge('button', 'left') - size * 1.2],
    ];
    const beyond = size * 9;
    riders = BUSY.flatMap((busy, lane) => {
      const each = Math.max(2, Math.round(((width + beyond * 2) / (size * 12)) * busy));
      const way = lane < SIDE ? -1 : 1;
      const y = middle(lane);
      return Array.from({ length: each }, (_, i): Rider => {
        const one = lane * 7 + i * 5;
        // They ride in twos and threes, with gaps between them.
        const spot = (i + ((lane * 37) % 100) / 100 + (i % 2 ? -0.1 : 0.1) + (((one * 61) % 100) / 100 - 0.5) * 0.2) / each;
        const x = -beyond + (((spot % 1) + 1) % 1) * (width + beyond * 2);
        const colour = COLOURS[way][(lane + i * 2) % 3];
        return { lane, way, side: 1, speed: 7.5 + ((lane * 3) % 4) * 1.3, pace: 1, x, y, aim: y, turn: 0, load: LOADS[one % LOADS.length], colour, helmet: HELMETS[one % HELMETS.length], trail: [] };
      });
    });
    steps = [];
    read();
    place();
    if (calmly.matches) {
      // One still picture. The traffic has to have been moving to have trails.
      playing = true;
      for (let i = 0; i < 90; i++) move(STEP);
      playing = false;
    }
    draw();
    wake();
  };

  addEventListener(
    'scroll',
    () => {
      read();
      wake();
    },
    { passive: true },
  );
  road.addEventListener('pointermove', (event) => {
    const box = road.getBoundingClientRect();
    steer = clamp((event.clientX - box.left) / box.width);
    wake();
  });
  const label = () => {
    button.textContent = playing ? 'Stop the traffic' : 'Start the traffic';
  };
  button.addEventListener('click', () => {
    playing = !playing;
    label();
    wake();
  });
  calmly.addEventListener('change', () => {
    playing = !calmly.matches;
    label();
    fill();
  });
  new ResizeObserver(fill).observe(canvas);
  // The words are measured again if their typefaces arrive late.
  if (document.fonts.status !== 'loaded') document.fonts.ready.then(fill);
  label();
  button.hidden = false;
  you.hidden = false;
}
