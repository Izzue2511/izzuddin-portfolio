/**
 * The street: motorbikes that steer around a traveler, who crosses as the page scrolls.
 * Scrolling is never changed. The traveler only follows a line near the bottom of the window.
 */

interface Bike {
  x: number;
  lane: number;
  /** Pixels a second. Negative rides left. */
  speed: number;
  body: string;
  shirt: string;
  helmet: string;
  passenger: boolean;
}

const INK = '#1d1218';
const RED = '#e4322b';
const YELLOW = '#ffd23f';
const TEAL = '#1f6f78';
const PAINT = [INK, RED, '#ffffff', YELLOW, TEAL];

/** Where the traveler walks, as a share of the window's height. */
const WALK_LINE = 0.72;
/** Closest a motorbike's lane comes to the traveler, and how early it starts to steer. */
const CLEARANCE = 72;
const REACH = 120;
/** Bikes leave and return this far outside the road. */
const MARGIN = 90;

const still = matchMedia('(prefers-reduced-motion: reduce)');
const night = matchMedia('(prefers-color-scheme: dark)');
let stopped = still.matches;

class Road {
  visible = false;
  private context: CanvasRenderingContext2D;
  private width = 0;
  private height = 0;
  private bikes: Bike[] = [];
  private x = 0;
  private y = 0;
  private targetX: number | null = null;
  private stride = 0;

  constructor(
    readonly element: HTMLElement,
    private canvas: HTMLCanvasElement,
    private traffic: number,
  ) {
    this.context = canvas.getContext('2d')!;
    const steer = (event: PointerEvent) => {
      const x = event.clientX - element.getBoundingClientRect().left;
      this.targetX = Math.max(40, Math.min(this.width - 40, x));
    };
    element.addEventListener('pointermove', steer);
    element.addEventListener('pointerdown', steer);
  }

  resize() {
    const width = this.element.clientWidth;
    const height = this.element.clientHeight;
    const density = Math.min(devicePixelRatio, 2);
    this.canvas.width = width * density;
    this.canvas.height = height * density;
    this.context.setTransform(density, 0, 0, density, 0, 0);
    // Stay at the same place across the road. The CSS crossing starts at the same 56%.
    this.x = this.width ? (this.x / this.width) * width : width * 0.56;
    this.targetX = null;
    this.width = width;
    this.height = height;
    this.y = this.walkLine();
    this.fill();
    this.draw();
  }

  /** Spread bikes over the lanes. Bikes in a lane share a speed, so they never meet. */
  private fill() {
    this.bikes = [];
    const lanes = Math.max(2, Math.round(this.height / 116) * 2);
    const span = this.width + MARGIN * 2;
    const perLane = Math.max(1, Math.round((span / 215) * this.traffic));
    let n = 0;
    for (let lane = 0; lane < lanes; lane++) {
      // Vietnam drives on the right, so the far half of the road rides left.
      const speed = (70 + ((lane * 37) % 5) * 16) * (lane < lanes / 2 ? -1 : 1);
      for (let i = 0; i < perLane; i++, n++) {
        const wobble = ((n * 53) % 100) / 100;
        const start = (lane * 0.37) % 1;
        const body = PAINT[(n * 7 + lane) % PAINT.length];
        const helmet = PAINT[(n * 3 + lane + 2) % PAINT.length];
        this.bikes.push({
          x: (((i + start + wobble * 0.4) / perLane) % 1) * span - MARGIN,
          lane: (this.height / lanes) * (lane + 0.5) + ((n * 31) % 13) - 6,
          speed,
          body,
          shirt: body === '#ffffff' ? RED : '#ffffff',
          helmet: helmet === body || helmet === '#ffffff' ? YELLOW : helmet,
          passenger: n % 4 === 0,
        });
      }
    }
  }

  private walkLine() {
    const y = innerHeight * WALK_LINE - this.element.getBoundingClientRect().top;
    return Math.max(-MARGIN, Math.min(this.height + MARGIN, y));
  }

  step(seconds: number) {
    const { x, y } = this;
    const jump = still.matches;
    this.y += (this.walkLine() - y) * (jump ? 1 : 1 - Math.exp(-seconds * 7));
    if (this.targetX !== null) this.x += (this.targetX - x) * (jump ? 1 : 1 - Math.exp(-seconds * 2.6));
    const walked = Math.hypot(this.x - x, this.y - y);
    this.stride += walked * 0.09;
    if (!stopped) {
      const span = this.width + MARGIN * 2;
      for (const bike of this.bikes) {
        bike.x = ((((bike.x + MARGIN + bike.speed * seconds) % span) + span) % span) - MARGIN;
      }
    }
    if (!stopped || walked > 0.05) this.draw();
  }

  /** The height a bike rides at. It bends away from the traveler and back to its lane. */
  private path(bike: Bike, x: number) {
    const near = Math.exp(-(((x - this.x) / REACH) ** 2));
    const gap = bike.lane - this.y;
    return this.y + (gap < 0 ? -1 : 1) * Math.sqrt(gap * gap + CLEARANCE * CLEARANCE * near);
  }

  draw() {
    this.context.clearRect(0, 0, this.width, this.height);
    if (night.matches) for (const bike of this.bikes) this.place(bike, () => this.headlight());
    for (const bike of this.bikes) this.place(bike, () => this.bike(bike));
    this.traveler();
  }

  private box(color: string, x: number, y: number, width: number, height: number, radius: number) {
    this.context.fillStyle = color;
    this.context.beginPath();
    this.context.roundRect(x, y, width, height, radius);
    this.context.fill();
  }

  private dot(color: string, x: number, y: number, radius: number) {
    this.context.fillStyle = color;
    this.context.beginPath();
    this.context.arc(x, y, radius, 0, Math.PI * 2);
    this.context.fill();
  }

  /** Draw with the origin on the bike, facing the way it rides. */
  private place(bike: Bike, paint: () => void) {
    const c = this.context;
    const way = Math.sign(bike.speed);
    const y = this.path(bike, bike.x);
    c.save();
    c.translate(bike.x, y);
    c.scale(way, 1);
    c.rotate(Math.atan2(this.path(bike, bike.x + way * 6) - y, 6));
    paint();
    c.restore();
  }

  private headlight() {
    const c = this.context;
    const beam = c.createLinearGradient(24, 0, 130, 0);
    beam.addColorStop(0, '#ffe9a8aa');
    beam.addColorStop(1, '#ffe9a800');
    c.fillStyle = beam;
    c.beginPath();
    c.moveTo(24, -3);
    c.lineTo(130, -22);
    c.lineTo(130, 22);
    c.lineTo(24, 3);
    c.fill();
  }

  private bike({ body, shirt, helmet, passenger }: Bike) {
    this.box(night.matches ? '#00000066' : '#1d121830', -24, -3, 52, 15, 7);
    this.box(INK, -28, -3, 14, 6, 3);
    this.box(INK, 16, -3, 14, 6, 3);
    this.box(body, -22, -6, 42, 12, 6);
    this.box(INK, 12, -12, 4, 24, 2);
    this.box(shirt, -8, -10, 13, 20, 6);
    this.dot(helmet, 1, 0, 6.5);
    if (passenger) {
      this.box(TEAL, -21, -9, 11, 18, 5);
      this.dot(YELLOW, -13, 0, 6);
    }
  }

  /** Seen from above: feet, shirt, backpack and hair, inside a ring that marks the visitor. */
  private traveler() {
    const c = this.context;
    const foot = Math.sin(this.stride) * 7;
    c.save();
    c.translate(this.x, this.y);
    this.box(night.matches ? '#00000077' : '#1d121833', -14, -7, 38, 28, 14);
    this.box(INK, -10, -5 + foot, 8, 13, 4);
    this.box(INK, 2, -5 - foot, 8, 13, 4);
    this.box(YELLOW, -18, -8, 36, 16, 8);
    this.box(RED, -11, -19, 22, 15, 5);
    this.dot('#4a2c22', 0, 1, 9);
    c.strokeStyle = night.matches ? YELLOW : INK;
    c.lineWidth = 3;
    c.beginPath();
    c.arc(0, 0, 33, 0, Math.PI * 2);
    c.stroke();
    c.restore();
  }
}

const roads = new Map<Element, Road>();
let last = 0;
let running = false;

function tick(now: number) {
  const seconds = Math.min(0.04, (now - last) / 1000);
  last = now;
  running = false;
  for (const road of roads.values()) {
    if (!road.visible) continue;
    road.step(seconds);
    running = true;
  }
  if (running) requestAnimationFrame(tick);
}

const sizes = new ResizeObserver((entries) => {
  for (const { target } of entries) roads.get(target)?.resize();
});
// Roads off the screen cost nothing: the loop ends when none is in view.
const sight = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) roads.get(target)!.visible = isIntersecting;
  if (running) return;
  running = true;
  last = performance.now();
  requestAnimationFrame(tick);
});

for (const element of document.querySelectorAll<HTMLElement>('.road')) {
  const canvas = element.querySelector('canvas');
  if (!canvas) continue;
  roads.set(element, new Road(element, canvas, Number(element.dataset.traffic)));
  sizes.observe(element);
  sight.observe(element);
}

const button = document.querySelector<HTMLButtonElement>('.stop');
const label = () => {
  if (button) button.textContent = stopped ? 'Start the traffic' : 'Stop the traffic';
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
night.addEventListener('change', () => roads.forEach((road) => road.draw()));
