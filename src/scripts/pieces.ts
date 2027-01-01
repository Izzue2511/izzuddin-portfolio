/** The working screens of SoloSimple. The words, fares and times are the app's own. */
import { lines, ride } from '../data/rides';

const still = matchMedia('(prefers-reduced-motion: reduce)');

for (const clock of document.querySelectorAll('.clock')) {
  const now = new Date();
  clock.textContent = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
}

/* XiClock: the visitor clocks in and out, at their own time. */
const attendance = document.querySelector('.attendance');
if (attendance) {
  const [clockedIn, clockedOut] = attendance.querySelectorAll('span');
  const button = attendance.querySelector('button')!;
  const status = attendance.querySelector('[role=status]')!;
  button.addEventListener('click', () => {
    const now = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    if (clockedOut.textContent) {
      clockedIn.textContent = clockedOut.textContent = status.textContent = '';
      button.textContent = 'Clock In';
    } else if (clockedIn.textContent) {
      clockedOut.textContent = now;
      status.textContent = `Clocked out at ${now}`;
      button.textContent = 'Start again';
    } else {
      clockedIn.textContent = now;
      status.textContent = `Clocked in at ${now}`;
      button.textContent = 'Clock Out';
    }
  });
}

/* Home: the date goes from before the trip to the middle of it, and back. */
const start = document.querySelector<HTMLElement>('.start');
if (start) {
  const date = start.querySelector('.date')!;
  const say = start.querySelector('.say')!;
  const hint = document.querySelector<HTMLElement>('[data-again]')!;
  const [first, again] = [hint.textContent!, hint.dataset.again!];
  const change = () => {
    const during = start.dataset.day === 'before';
    start.dataset.day = during ? 'during' : 'before';
    date.setAttribute(
      'aria-label',
      during ? 'Saigon, Tuesday 22 December. Go back to before the trip' : 'Hanoi, Friday 20 November. Go to day 9 of the trip',
    );
    // The words beside the phone always say what a tap does from here.
    hint.textContent = during ? again : first;
  };
  date.addEventListener('click', change);

  // The first screen shows once what it does. Anything the visitor does stops it.
  if (!still.matches && scrollY === 0) {
    const events = ['pointerdown', 'keydown', 'wheel', 'scroll', 'change'];
    // After the phone has been picked up.
    let wait = setTimeout(() => {
      say.setAttribute('aria-live', 'off');
      change();
      wait = setTimeout(() => {
        change();
        stop();
      }, 3000);
    }, 2200);
    const stop = () => {
      clearTimeout(wait);
      say.setAttribute('aria-live', 'polite');
      for (const name of events) removeEventListener(name, stop, true);
    };
    for (const name of events) addEventListener(name, stop, { capture: true, passive: true });
  }
}

/* Trip planning and the checklist: picking a day or a part brings it up in the list below. */
for (const piece of document.querySelectorAll<HTMLElement>('.trip, .checklist')) {
  const list = piece.querySelector<HTMLElement>('.list')!;
  const parts = [...list.querySelectorAll<HTMLElement>('[data-part]')];
  const strip = piece.querySelector<HTMLElement>('.strip');
  const cities = piece.querySelectorAll('.city');
  const pick = (input: HTMLInputElement) => {
    const part = parts[Number(input.value)];
    const behavior = still.matches ? 'auto' : 'smooth';
    // The first day in a city brings the city's name with it.
    const first = part.matches('.day:first-child') ? (part.parentElement!.previousElementSibling as HTMLElement) : part;
    list.scrollTo({ top: first.offsetTop - (list.firstElementChild as HTMLElement).offsetTop, behavior });
    if (!strip) return;
    const label = input.parentElement!;
    strip.scrollTo({ left: label.offsetLeft - (strip.clientWidth - label.offsetWidth) / 2, behavior });
    for (const each of parts) each.classList.toggle('on', each === part);
    const city = [...list.querySelectorAll('ol')].indexOf(part.parentElement as HTMLOListElement);
    cities.forEach((each, i) => each.classList.toggle('here', i === city));
  };
  piece.addEventListener('change', (event) => {
    const input = event.target as HTMLInputElement;
    if (input.type === 'radio') pick(input);
  });
  if (strip) cities[0].classList.add('here');
  // The Tab key can reach a part that isn't picked.
  else
    list.addEventListener('focusin', (event) => {
      const part = parts.indexOf((event.target as Element).closest<HTMLElement>('[data-part]')!);
      if ((event.target as Element).matches(':focus-visible')) piece.querySelectorAll<HTMLInputElement>('.choice input')[part].checked = true;
    });
}

/* The checklist and health: both count toward the 32 things to do before the trip. */
const lists = [...document.querySelectorAll('.checklist, .health')];
const count = () => {
  const done = lists.map((piece) => piece.querySelectorAll('[data-task]:checked').length);
  const all = done.reduce((sum, some) => sum + some, 0);
  lists.forEach((piece, i) => {
    piece.querySelector('[data-done]')!.textContent = String(piece.matches('.health') ? done[i] : all);
    piece.querySelector<HTMLElement>('.progress i')?.style.setProperty('scale', `${all / 32} 1`);
  });
};
for (const piece of lists) piece.addEventListener('change', count);
// Coming back to the page, the browser may bring back the ticks.
addEventListener('pageshow', count);

/* Getting around: the slider goes along the stops of the line. */
for (const piece of document.querySelectorAll<HTMLElement>('.around')) {
  const slider = piece.querySelector<HTMLInputElement>('[type=range]')!;
  const plan = () => {
    const line = lines[Number(piece.querySelector<HTMLInputElement>('[name=line]:checked')!.value)];
    if (piece.dataset.line !== line.id) {
      piece.dataset.line = line.id;
      piece.style.setProperty('--line', line.color);
      slider.max = String(line.stops.length - 1);
      slider.value = String(line.first);
    }
    const words = { ...ride(line, Number(slider.value)), sign: line.sign };
    for (const [name, text] of Object.entries(words)) {
      const place = piece.querySelector(`[data-ride=${name}]`);
      if (place) place.textContent = text;
    }
    slider.setAttribute('aria-valuetext', `${words.to}, ${words.sum}`);
  };
  piece.addEventListener('input', plan);
  addEventListener('pageshow', plan);
}

/* On phones, only the screens in view are drawn at first, for a quicker start. After loading, the others are drawn
   one at a time, so that a fast swipe never shows an empty screen. */
addEventListener('load', () => {
  const waiting = [...document.querySelectorAll<HTMLElement>('.stage .piece')];
  const later = window.requestIdleCallback ?? ((run: () => void) => setTimeout(run, 50));
  const draw = () => {
    const piece = waiting.shift();
    if (!piece) return;
    piece.style.contentVisibility = 'visible';
    later(draw);
  };
  later(draw);
});
