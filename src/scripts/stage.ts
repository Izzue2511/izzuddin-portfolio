/**
 * Picks the app on the phone. Scrolling goes down the list, and a pointer resting on a name, a click or the arrow
 * keys pick one directly. Each app fills the window with its colour. The phone also turns to face the pointer.
 */
import { grab } from './grab';
import { FLAT, joined, WIDE } from './hand-over';

const stage = document.querySelector<HTMLElement>('.stage');
const street = document.querySelector<HTMLElement>('.crossing');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
/** Smaller windows, and tablets on their side, show the phones in rows to swipe, with nothing to pick. */
const wide = matchMedia(WIDE);

/** How long one screen takes to push the other away. The stylesheet has the same. */
const PUSH = 420;
/** As in the stylesheet */
const curve = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || 'ease-out';
/** The first app stays until the page has moved this far. */
const START = 60;
/** SoloSimple's screens need less of the way than an app each, but always more than one step of a mouse wheel. */
const STEP = 125;
const SHORT = 0.75;

/** How an app comes onto the phone */
type How = 'turning' | 'sliding' | 'thrown' | 'swapped';

if (stage && street) {
  const inputs = [...stage.querySelectorAll<HTMLInputElement>('.pick input')];
  const apps = inputs.map((input) => input.closest<HTMLElement>('.app')!);
  const own = apps.filter((app) => app.dataset.app).length;
  const room = stage.querySelector<HTMLElement>('.room')!;
  let current = inputs.findIndex((input) => input.checked);
  let [pushing, changed, waiting, resting] = [0, 0, 0, 0];

  const settle = () => {
    clearTimeout(pushing);
    stage.querySelector('.leaving')?.classList.remove('leaving');
  };

  const [spread, push] = [curve('--ease-spread'), curve('--ease-out')];
  let spreading: Animation | undefined;
  /** The new colour spreads out from the phone, or comes in with the screen that's pushed on. Swapped, it's there at once. */
  // Pushed on, it goes past the edge. Slowing down just before it would leave a thin line of the old colour.
  const paint = (next: number, how: How, way: number) => {
    const scrolled = how === 'sliding';
    const before = room.style.getPropertyValue('--tint');
    room.style.setProperty('--was', before);
    room.style.setProperty('--tint', apps[next].style.getPropertyValue('--tint'));
    spreading?.cancel();
    if (how === 'swapped' || calm.matches || !wide.matches) return;
    spreading = room.animate(
      { clipPath: scrolled ? way > 0 ? ['inset(100% 0 0)', 'inset(-12% 0 0)'] : ['inset(0 0 100%)', 'inset(0 0 -12%)'] : ['circle(0)', 'circle(120vmax)'] },
      { duration: scrolled ? PUSH : 800, easing: scrolled ? push : spread, pseudoElement: '::before' },
    );
  };

  /**
   * Opens an app. Clicked, the phone turns all the way around. While scrolling, or under a pointer that rests on its
   * name, its screen is pushed on. Thrown, it's already turning. From the keyboard it's swapped at once, so that the
   * arrow keys go down the list as fast as they're pressed.
   */
  const show = (next: number, how: How, way = next > current ? 1 : -1) => {
    if (next === current) return;
    settle();
    const scrolled = how === 'sliding';
    stage.style.setProperty('--way', `${way}`);
    for (const name of ['turning', 'sliding', 'thrown', 'swapped']) stage.classList.toggle(name, name === how);
    paint(next, how, way);
    if (scrolled && !calm.matches) {
      apps[current].classList.add('leaving');
      pushing = window.setTimeout(settle, PUSH);
    }
    inputs[next].checked = true;
    current = next;
    changed = performance.now();
  };

  /* By hand. What's picked stays until the page has clearly moved on. */
  let held: number | null = null;
  let following = 0;
  const choose = (next: number, how: How = 'turning', way?: number) => {
    show(next, how, way);
    held = scrollY;
    // The arrow keys may scroll the page to the name they reach.
    following = inputs[next].matches(':focus-visible') ? performance.now() + 700 : 0;
  };
  stage.addEventListener('change', (event) => {
    const next = inputs.indexOf(event.target as HTMLInputElement);
    if (next >= 0) choose(next, inputs[next].matches(':focus-visible') ? 'swapped' : 'turning');
  });

  /* SoloSimple's own buttons open its other screens. */
  stage.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLElement>('[data-open]');
    if (!button) return;
    const next = apps.findIndex((app) => app.dataset.app === button.dataset.open);
    if (wide.matches) {
      choose(next);
      // The button goes away with its screen, so the Tab key goes on from the name in the list.
      if (event.detail === 0) inputs[next].focus({ preventScroll: true });
      return;
    }
    const row = apps[next].parentElement!;
    row.scrollBy({ left: apps[next].getBoundingClientRect().left - row.firstElementChild!.getBoundingClientRect().left - row.scrollLeft, behavior: calm.matches ? 'auto' : 'smooth' });
  });

  /** The name the pointer is on. */
  let over: Element | null = null;

  /* By scrolling. Each name gets more of the way than one step of a mouse wheel, so that none is passed over. */
  const follow = () => {
    if (!wide.matches) return;
    // The last app has to be open before the phone lies flat.
    const end = street.offsetTop - innerHeight * (joined.matches ? FLAT : 1);
    const now = performance.now();
    if (held !== null && scrollY < end) {
      if (now < following) held = scrollY;
      if (Math.abs(scrollY - held) < START) return;
    }
    held = null;
    const even = (end - START) / inputs.length;
    const short = Math.min(even, Math.max(STEP, even * SHORT));
    const long = (end - START - short * own) / (inputs.length - own);
    const gone = Math.max(0, scrollY - START);
    const next = Math.min(inputs.length - 1, Math.floor(gone < short * own ? gone / short : own + (gone - short * own) / long));
    // Scrolling fast skips some, so that each one that opens can be seen.
    const early = changed + PUSH * 0.62 - now;
    clearTimeout(waiting);
    if (early > 0 && scrollY < end) waiting = window.setTimeout(follow, early);
    else show(next, 'sliding');
  };

  let ready = false;
  /**
   * The other screens aren't needed for the first view. After it they are drawn ahead, and shown together with the phone,
   * so that a busy computer never shows an empty one.
   */
  const load = () => {
    if (ready || !wide.matches) return;
    ready = true;
    for (const image of stage.querySelectorAll('img')) {
      image.loading = 'eager';
      image.decoding = 'sync';
      image.decode().catch(() => {});
    }
  };
  addEventListener('load', load);
  addEventListener(
    'scroll',
    () => {
      load();
      // The names move under a pointer that rests, and that picks nothing.
      clearTimeout(resting);
      over = null;
      follow();
    },
    { passive: true },
  );
  new ResizeObserver(follow).observe(stage);
  // Coming back to the page, the browser may bring back the app that was picked.
  addEventListener('pageshow', () => {
    current = inputs.findIndex((input) => input.checked);
    room.style.setProperty('--tint', apps[current].style.getPropertyValue('--tint'));
    follow();
  });

  /** Until the phone lies flat for the street. */
  const free = () => wide.matches && scrollY <= street.offsetTop - innerHeight * FLAT;
  grab(stage, {
    frame: () => apps[current].querySelector<HTMLElement>('.frame')!,
    next: (way) => choose((current + 1) % inputs.length, 'thrown', way),
    free,
  });

  let [lastX, lastY] = [-1, -1];
  stage.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' || (event.clientX === lastX && event.clientY === lastY)) return;
    if (stage.classList.contains('in-hand')) return;
    [lastX, lastY] = [event.clientX, event.clientY];
    const target = event.target as Element;
    // The app's own name stands for its first screen.
    const label = target.closest<HTMLLabelElement>('.pick, h2 label');
    if (label !== over) {
      over = label;
      clearTimeout(resting);
      // Wait a moment, so that crossing the list on the way to the phone changes nothing.
      if (label && free()) resting = window.setTimeout(() => choose(inputs.indexOf(label.control as HTMLInputElement), 'sliding'), 110);
    }
    if (calm.matches) return;
    // Over the phone it lies flat and comes closer, so that it's easy to use.
    const near = target.closest('.frame');
    const across = near ? 0 : event.clientX / innerWidth - 0.5;
    const down = near ? 0 : event.clientY / innerHeight - 0.5;
    stage.style.setProperty('--turn', `${(across * 34).toFixed(1)}deg`);
    stage.style.setProperty('--lean', `${(down * -18).toFixed(1)}deg`);
    stage.style.setProperty('--near', near ? '1.03' : '1');
    stage.style.setProperty('--shine', `${(50 - across * 90).toFixed(0)}%`);
  });
  stage.addEventListener('pointerleave', () => {
    clearTimeout(resting);
    over = null;
  });
}
