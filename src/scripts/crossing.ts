/** The street at full size. Scrolling walks the reader across, and the traffic goes around them. */

interface Rider {
  lane: number;
  way: 1 | -1;
  /** Which side of the reader they pass on. Decided from a distance and then kept. */
  side: 1 | -1;
  /** In dot sizes per second, so that small screens feel the same as large ones. */
  speed: number;
  x: number;
  y: number;
  /** Where the rider has just been, newest last. */
  trail: { x: number; y: number }[];
}

const LANES = 8;
const TRAIL = 26;
const STEP = 1 / 60;
const calmly = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (value: number) => Math.min(1, Math.max(0, value));

const section = document.querySelector<HTMLElement>('.crossing');
if (section) {
  const road = section.querySelector<HTMLElement>('.road')!;
  const canvas = section.querySelector('canvas')!;
  const button = section.querySelector('button')!;
  const you = section.querySelector<HTMLElement>('.you')!;
  const c = canvas.getContext('2d')!;

  let playing = !calmly.matches;
  let riders: Rider[] = [];
  let steps: { x: number; y: number }[] = [];
  const dot = { x: 0, y: 0 };
  /** Where the pointer wants the dot, from 0 to 1 across the road. */
  let steer = 0.5;
  let walked = 0.5;
  let [width, height, kerb, size] = [0, 0, 0, 0];
  let [frame, last, sampled, settled] = [0, 0, 0, 0];

  const middle = (lane: number) => kerb + ((height - kerb * 2) / LANES) * (lane + 0.5);
  /** Where the rider wants to be: in their lane, or as far out of it as the reader needs. */
  const target = (rider: Rider) => {
    const lane = middle(rider.lane);
    const room = size * 2.7;
    const ahead = (rider.x + rider.way * size - dot.x) / (size * 4.6);
    const spare = () => (lane - dot.y) * rider.side;
    if (Math.abs(ahead) > 1.8 || spare() < -room * 1.3) rider.side = lane < dot.y ? -1 : 1;
    // Nobody rides on the pavement. If there's too little road on that side, they take the other
    // while there's still time, and squeeze past if there isn't.
    const there = dot.y + rider.side * (room + size * 0.5);
    const blocked = rider.side > 0 ? there > height - kerb : there < kerb;
    if (blocked && (ahead * rider.way < -0.65 || ahead * rider.way > 1.2)) rider.side = rider.side > 0 ? -1 : 1;
    const clear = (spare() + room + Math.sqrt((spare() - room) ** 2 + room * room * 0.15)) / 2;
    const y = lane + (dot.y + rider.side * clear - lane) * Math.exp(-ahead * ahead);
    const edge = kerb + size * 0.7;
    return Math.min(height - edge, Math.max(edge, y));
  };

  /** Reads the scroll position: first the phone grows into the street, then the dot walks. */
  const read = () => {
    if (calmly.matches) {
      walked = 0.5;
      return;
    }
    const box = section.getBoundingClientRect();
    const gone = -box.top / innerHeight;
    const travel = box.height / innerHeight - 1;
    road.parentElement!.style.setProperty('--grown', clamp((gone + 0.55) / 0.85).toFixed(4));
    walked = clamp((gone - 0.3) / (travel - 0.45));
    road.classList.toggle('made', walked > 0.95);
  };

  const place = (share: number) => {
    const room = size * 2;
    // There are words at both ends of the pavement, so the dot keeps nearer the middle there.
    const free = 0.3 + 0.7 * clamp(Math.min(walked / 0.08, (1 - walked) / 0.1));
    dot.x += (room + (0.5 + (steer - 0.5) * free) * (width - room * 2) - dot.x) * share;
    dot.y += (kerb / 2 + walked * (height - kerb) - dot.y) * share;
  };

  const move = (seconds: number) => {
    place(1 - Math.exp(-seconds * 9));
    const swerve = 1 - Math.exp(-seconds * 11);
    const beyond = size * 9;
    sampled += seconds;
    const sample = sampled >= STEP;
    if (sample) sampled %= STEP;
    for (const rider of riders) {
      if (playing) rider.x += rider.way * rider.speed * size * seconds;
      rider.y += (target(rider) - rider.y) * swerve;
      if (rider.way * (rider.x - width / 2) > width / 2 + beyond) {
        rider.x -= rider.way * (width + beyond * 2);
        rider.y = target(rider);
        rider.trail = [];
      }
      if (!sample) continue;
      rider.trail.push({ x: rider.x, y: rider.y });
      if (rider.trail.length > TRAIL) rider.trail.shift();
    }
    // Footsteps, one side then the other. Walking back picks them up again.
    while (steps.length && steps[steps.length - 1].y > dot.y) steps.pop();
    const before = steps[steps.length - 1];
    if (!before || Math.hypot(dot.x - before.x, dot.y - before.y) > size * 0.95) steps.push({ ...dot });
  };

  const draw = () => {
    c.clearRect(0, 0, width, height);
    c.fillStyle = '#ffffff';
    steps.forEach((step, i) => {
      if (step.y > dot.y - size * 0.9) return;
      c.globalAlpha = step.y < kerb ? 0 : 0.5;
      c.beginPath();
      c.ellipse(step.x + (i % 2 ? 1 : -1) * size * 0.3, step.y, size * 0.13, size * 0.24, 0, 0, Math.PI * 2);
      c.fill();
    });
    c.globalAlpha = 1;

    const half = size * 0.45;
    for (const { x, y, way, trail } of riders) {
      const colour = way < 0 ? '217, 242, 139' : '255, 178, 92';
      const tail = trail[0];
      if (tail && Math.abs(x - tail.x) > 2) {
        const light = c.createLinearGradient(tail.x, 0, x, 0);
        light.addColorStop(0, `rgba(${colour}, 0)`);
        light.addColorStop(1, `rgba(${colour}, 0.62)`);
        c.fillStyle = light;
        c.beginPath();
        c.moveTo(tail.x, tail.y);
        trail.forEach((point, i) => c.lineTo(point.x, point.y - (half * i) / TRAIL));
        c.lineTo(x, y - half);
        c.lineTo(x, y + half);
        for (let i = trail.length - 1; i > 0; i--) c.lineTo(trail[i].x, trail[i].y + (half * i) / TRAIL);
        c.fill();
      }
      const from = trail[trail.length - 4] ?? { x: x - way, y };
      c.save();
      c.translate(x, y);
      c.rotate(Math.max(-0.6, Math.min(0.6, Math.atan2(y - from.y, Math.abs(x - from.x) || 1))) * way);
      c.fillStyle = `rgb(${colour})`;
      c.beginPath();
      c.roundRect(-size * 1.1, -half, size * 2.2, half * 2, half);
      c.fill();
      c.restore();
    }

    you.style.transform = `translate(${(dot.x - size).toFixed(1)}px, ${(dot.y - size).toFixed(1)}px)`;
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
    size = Math.min(34, Math.max(17, Math.min(width, height) * 0.03));
    you.style.fontSize = `${size / 1.4}px`;
    const beyond = size * 9;
    const each = Math.max(3, Math.round((width + beyond * 2) / (size * 10.5)));
    riders = Array.from({ length: LANES * each }, (_, i) => {
      const lane = i % LANES;
      const spot = (Math.floor(i / LANES) + ((lane * 37) % 100) / 100 + (((i * 61) % 100) / 100 - 0.5) * 0.35) / each;
      const x = -beyond + (((spot % 1) + 1) % 1) * (width + beyond * 2);
      return { lane, way: lane < LANES / 2 ? -1 : 1, side: 1, speed: 7.5 + ((lane * 3) % 4) * 1.3, x, y: middle(lane), trail: [] };
    });
    steps = [];
    read();
    place(1);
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
  label();
  button.hidden = false;
  you.hidden = false;
}
