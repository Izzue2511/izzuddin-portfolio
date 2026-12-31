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

  const show = piece.querySelector('button')!;
  const written = piece.querySelector<HTMLElement>('.written')!;
  const label = show.textContent;
  show.addEventListener('click', () => {
    written.hidden = !written.hidden;
    show.setAttribute('aria-expanded', String(!written.hidden));
    show.textContent = written.hidden ? label : 'Back to the price';
  });
}

/* The first screen shows once what it does: the quote goes up by itself and comes back. Anything the visitor does stops it. */
const quote = document.querySelector<HTMLInputElement>('.price input');
if (quote && !still.matches && scrollY === 0) {
  /** Milliseconds, and dong. */
  const path = [[0, 180_000], [1400, 460_000], [2500, 460_000], [3500, 180_000]];
  const output = quote.closest('.price')!.querySelector('output')!;
  const events = ['pointerdown', 'keydown', 'wheel', 'scroll', 'input', 'change'];
  let frame = 0;
  let moved: Event;
  const move = (amount: number) => {
    quote.value = String(amount);
    moved = new Event('input');
    quote.dispatchEvent(moved);
  };
  const stop = (event?: Event) => {
    if (event === moved) return;
    clearTimeout(wait);
    cancelAnimationFrame(frame);
    for (const name of events) removeEventListener(name, stop, true);
    // A hand on the slider takes over from where it is.
    if (event?.target !== quote) move(path[0][1]);
    output.removeAttribute('aria-live');
  };
  const play = (start: number) => {
    const time = performance.now() - start;
    const next = path.findIndex(([at]) => at > time);
    if (next < 0) return stop();
    const [[from, low], [to, high]] = [path[next - 1], path[next]];
    const share = (time - from) / (to - from);
    move(low + (high - low) * share * share * (3 - 2 * share));
    frame = requestAnimationFrame(() => play(start));
  };
  // After the phone has been picked up.
  const wait = setTimeout(() => {
    output.setAttribute('aria-live', 'off');
    play(performance.now());
  }, 2200);
  for (const name of events) addEventListener(name, stop, { capture: true, passive: true });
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
