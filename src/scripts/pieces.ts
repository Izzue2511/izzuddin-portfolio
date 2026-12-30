/** The working pieces of SoloSimple. The words and the price rules are the app's own. */

const still = matchMedia('(prefers-reduced-motion: reduce)');
const vnd = new Intl.NumberFormat('en-US');

for (const clock of document.querySelectorAll('.clock')) {
  const now = new Date();
  clock.textContent = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
}

/* Meeting the driver: count the ticks. */
for (const piece of document.querySelectorAll('.driver')) {
  const count = () => {
    piece.querySelector('output')!.value = `${piece.querySelectorAll(':checked').length} of 4 match`;
  };
  count();
  piece.addEventListener('change', count);
}

/* Checking a price: green up to the top of the usual range, red above the red flag. */
const LIGHTS = {
  green: { say: 'That’s a fair\nprice.', lead: 'Agree the total before you start.', pill: 'Green · fair range' },
  amber: { say: 'A little above\nthe usual price.', lead: 'You can ask for less, calmly.', pill: 'Amber · check first' },
  red: { say: 'That’s far above\nthe usual price.', lead: 'You can say no. Nothing is agreed yet.', pill: 'Red · walk-away range' },
};
for (const piece of document.querySelectorAll<HTMLElement>('.price')) {
  const quote = piece.querySelector<HTMLInputElement>('input')!;
  const write = (name: string, text: string) => {
    piece.querySelector<HTMLElement>(`[data-${name}]`)!.innerText = text;
  };
  const judge = () => {
    const amount = Number(quote.value);
    const light = amount <= 200_000 ? 'green' : amount <= 400_000 ? 'amber' : 'red';
    piece.querySelector('output')!.value = `${vnd.format(amount)} VND`;
    quote.setAttribute('aria-valuetext', `${vnd.format(amount)} dong. ${LIGHTS[light].pill}`);
    if (piece.dataset.light === light) return;
    piece.dataset.light = light;
    for (const [name, text] of Object.entries(LIGHTS[light])) write(name, text);
  };
  judge();
  quote.addEventListener('input', judge);
}

/* Going out at night: work out the time from the visitor's own clock. */
for (const piece of document.querySelectorAll('.checkin')) {
  const start = piece.querySelector('button')!;
  const left = piece.querySelector('[data-left]')!;
  let due = new Date();
  const remaining = () => {
    const minutes = Math.max(0, Math.round((due.getTime() - Date.now()) / 60_000));
    return `${Math.floor(minutes / 60)} h ${minutes % 60} min`;
  };
  const choose = () => {
    const value = piece.querySelector<HTMLInputElement>(':checked')!.value;
    due = new Date();
    if (value === 'midnight') due.setHours(24, 0, 0, 0);
    else due.setHours(due.getHours() + Number(value));
    const time = `${String(due.getHours()).padStart(2, '0')}:${String(due.getMinutes()).padStart(2, '0')}`;
    piece.querySelector('output')!.value = time;
    left.textContent = `in ${remaining()}`;
    start.textContent = `Start check-in · ${time}`;
  };
  choose();
  piece.addEventListener('change', choose);
  start.addEventListener('click', () => {
    start.textContent = `${remaining()} left`;
  });
}

/* Crossing the street: scooters go around the dot, which crosses by itself or follows a finger. */
const CROSSING = 9;
for (const road of document.querySelectorAll<HTMLElement>('.street .road')) {
  const canvas = road.querySelector('canvas')!;
  const button = road.querySelector('button')!;
  const c = canvas.getContext('2d')!;
  let playing = !still.matches;
  let hand: { x: number; y: number } | null = null;
  let walked = still.matches ? CROSSING / 2 : 1;
  let ridden = 0;
  let last = 0;
  let frame = 0;
  let width = 0;
  let height = 0;
  const dot = { x: 0, y: 0 };

  const draw = () => {
    const unit = width / 100;
    const lanes = 8;
    const kerb = height * 0.09;
    const gap = (height - kerb * 2) / lanes;
    c.clearRect(0, 0, width, height);
    c.fillStyle = '#193f33';
    c.fillRect(0, 0, width, height);
    c.fillStyle = '#edf1e7';
    c.fillRect(0, 0, width, kerb);
    c.fillRect(0, height - kerb, width, kerb);
    c.fillStyle = '#c7cebb';
    for (let x = 0; x < width; x += unit * 9) {
      c.fillRect(x, 0, 1, kerb);
      c.fillRect(x, height - kerb, 1, kerb);
    }
    c.fillStyle = '#ffffff55';
    for (let x = unit * 2; x < width; x += unit * 9) c.fillRect(x, height / 2 - 1, unit * 5, 2);
    const span = width * 1.3;
    c.fillStyle = '#d9f28b';
    for (let lane = 0; lane < lanes; lane++) {
      const way = lane < lanes / 2 ? -1 : 1;
      const middle = kerb + gap * (lane + 0.5);
      for (let n = 0; n < 3; n++) {
        const along = (n / 3 + ((lane * 37) % 100) / 100) * span + way * ridden * unit * (15 + ((lane * 3) % 4) * 3);
        const x = (((along % span) + span) % span) - width * 0.15;
        // The nearer a scooter is, the further it bends out of its lane.
        const bend = (at: number) => {
          const away = middle - dot.y;
          const near = Math.exp(-(((at - dot.x) / (unit * 15)) ** 2));
          return dot.y + (away < 0 ? -1 : 1) * Math.sqrt(away * away + (unit * 13) ** 2 * near);
        };
        c.save();
        c.translate(x, bend(x));
        c.rotate(Math.atan2(bend(x + 4) - bend(x), 4));
        c.beginPath();
        c.roundRect(-unit * 5, -unit * 2.1, unit * 10, unit * 4.2, unit * 2.1);
        c.fill();
        c.restore();
      }
    }
    const share = walked / CROSSING;
    c.globalAlpha = hand ? 1 : Math.min(1, share * 8, (1 - share) * 8);
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(dot.x, dot.y, unit * 4.6, 0, Math.PI * 2);
    c.fill();
    c.globalAlpha = 1;
  };
  const place = (jump: boolean) => {
    const aim = hand ?? { x: width * 0.5, y: height * (1 - walked / CROSSING) };
    const ease = jump || !hand ? 1 : 0.25;
    dot.x += (aim.x - dot.x) * ease;
    dot.y += (aim.y - dot.y) * ease;
  };
  const tick = (now: number) => {
    const seconds = Math.min(0.04, Math.max(0, (now - last) / 1000));
    last = now;
    frame = 0;
    // Another app is on the phone, or it's off the screen: stop until it's back.
    const box = canvas.getBoundingClientRect();
    if (!canvas.checkVisibility({ visibilityProperty: true }) || box.bottom < 0 || box.top > innerHeight) return;
    if (playing) {
      ridden += seconds;
      if (!hand) walked = (walked + seconds) % CROSSING;
    }
    place(false);
    draw();
    if (playing || hand) wake();
  };
  const wake = () => {
    if (!frame) frame = requestAnimationFrame(tick);
  };
  const follow = (event: PointerEvent) => {
    if (event.target === button || (event.type === 'pointermove' && event.pointerType !== 'mouse' && !hand)) return;
    const box = canvas.getBoundingClientRect();
    // The phone may be tilted or enlarged, so scale to the road's own size.
    hand = { x: ((event.clientX - box.left) / box.width) * width, y: ((event.clientY - box.top) / box.height) * height };
    wake();
  };
  const release = () => {
    if (!hand) return;
    // Never step backwards: carry on from here.
    walked = Math.min(CROSSING - 0.01, Math.max(0.01, (1 - dot.y / height) * CROSSING));
    hand = null;
    wake();
  };
  road.addEventListener('pointerdown', follow);
  road.addEventListener('pointermove', follow);
  for (const end of ['pointerleave', 'pointerup', 'pointercancel'] as const) {
    road.addEventListener(end, (event) => {
      if (end === 'pointerleave' || event.pointerType !== 'mouse') release();
    });
  }
  const label = () => {
    button.textContent = playing ? 'Pause' : 'Play';
  };
  button.addEventListener('click', () => {
    playing = !playing;
    label();
    wake();
  });
  still.addEventListener('change', () => {
    playing = !still.matches;
    label();
    wake();
  });
  new ResizeObserver(() => {
    const density = Math.min(devicePixelRatio, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * density;
    canvas.height = height * density;
    c.setTransform(density, 0, 0, density, 0, 0);
    place(true);
    draw();
    wake();
  }).observe(canvas);
  document.addEventListener('change', wake);
  document.addEventListener('scroll', wake, { passive: true });
  label();
  button.hidden = false;
}
