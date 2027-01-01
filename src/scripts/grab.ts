/**
 * The phone beside the list can be picked up with a mouse. It follows the pointer, turns over as it's moved sideways, and
 * swings back when it's let go. Thrown, it spins all the way around and comes back as the next app.
 * The list does the same without a mouse, so nothing depends on this.
 */
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/** A press that moves less than this is a click. */
const SLACK = 7;
/** How many degrees the phone turns for each pixel sideways. */
const TURN = 0.3;
/** How fast the pointer has to let go of it, in pixels a second, or how far it has to be turned over, to go all the way around. */
const FLICK = 750;
const OVER = 105;

interface Hooks {
  /** The phone that shows now. */
  frame: () => HTMLElement;
  /** Opens the next app while the back is facing the reader. */
  next: (way: 1 | -1) => void;
  /** Whether the phone is still there to be taken. */
  free: () => boolean;
}

export const grab = (stage: HTMLElement, { frame, next, free }: Hooks) => {
  /** Where the phone is, and how fast it's going: across, down and around. */
  const at = [0, 0, 0];
  const speed = [0, 0, 0];
  /** Where the hand is, from where it took the phone. */
  let [handX, handY] = [0, 0];
  let [fromX, fromY] = [0, 0];
  let state: 'rest' | 'pressed' | 'held' | 'loose' = 'rest';
  /** Which way it's spinning on to the next app, and whether that has opened. */
  let spin: 0 | 1 | -1 = 0;
  let swapped = false;
  let [pulled, pulledAt, pull] = [0, 0, 0];
  let last = 0;
  let drawn: HTMLElement | null = null;

  const draw = () => {
    const now = frame();
    if (drawn && drawn !== now) drawn.style.transform = '';
    drawn = now;
    const [x, y, turned] = at;
    const limit = (value: number, most: number) => Math.max(-most, Math.min(most, value));
    now.style.transform = `perspective(1500px) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotateY(${turned.toFixed(2)}deg) rotateX(${limit(speed[1] * -0.012, 16).toFixed(2)}deg) rotateZ(${limit(speed[0] * 0.008, 11).toFixed(2)}deg)`;
  };

  /** Puts it down. The stylesheet takes it from here to where it faces the pointer. */
  const rest = () => {
    state = 'rest';
    at.fill(0);
    speed.fill(0);
    spin = 0;
    if (drawn) draw();
    requestAnimationFrame(() => {
      if (state !== 'rest') return;
      stage.classList.remove('grabbed', 'in-hand');
      if (drawn) drawn.style.transform = '';
      drawn = null;
    });
  };

  const step = (now: number) => {
    if (state !== 'held' && state !== 'loose') return;
    if (!free()) return rest();
    const held = state === 'held';
    const to = held ? [handX, handY, handX * TURN] : [0, 0, spin * 360];
    const [stiff, damp] = held ? [420, 34] : [95, 12.5];
    // In short steps, so that a slow frame can't throw it out of the window.
    let left = Math.min(0.05, (now - last) / 1000);
    last = now;
    while (left > 0) {
      const time = Math.min(left, 1 / 240);
      for (let i = 0; i < 3; i++) {
        const around = !held && i === 2 && spin;
        speed[i] += ((around ? 46 : stiff) * (to[i] - at[i]) - (around ? 12.5 : damp) * speed[i]) * time;
        at[i] += speed[i] * time;
      }
      left -= time;
    }
    if (spin && !swapped && Math.abs(at[2]) >= 90) {
      swapped = true;
      next(spin);
    }
    if (!held && at.every((value, i) => Math.abs(value - to[i]) < 0.4 && Math.abs(speed[i]) < 12)) return rest();
    draw();
    requestAnimationFrame(step);
  };

  const move = (event: PointerEvent) => {
    handX = event.clientX - fromX;
    handY = event.clientY - fromY;
    if (state === 'pressed') {
      if (Math.hypot(handX - at[0], handY - at[1]) < SLACK) return;
      stage.classList.add('grabbed', 'in-hand');
      state = 'held';
      last = performance.now();
      requestAnimationFrame(step);
    }
    const passed = event.timeStamp - pulledAt;
    if (passed > 0) pull = pull * 0.4 + (((event.clientX - pulled) / passed) * 1000) * 0.6;
    [pulled, pulledAt] = [event.clientX, event.timeStamp];
  };

  const drop = (event: PointerEvent) => {
    removeEventListener('pointermove', move);
    removeEventListener('pointerup', drop);
    removeEventListener('pointercancel', drop);
    if (state !== 'held') {
      if (state === 'pressed') rest();
      return;
    }
    state = 'loose';
    stage.classList.remove('in-hand');
    // The button or link under it wasn't meant.
    const swallow = (click: Event) => {
      click.preventDefault();
      click.stopPropagation();
    };
    addEventListener('click', swallow, true);
    setTimeout(() => removeEventListener('click', swallow, true));
    if (event.type === 'pointercancel') return;
    // A hand that stopped before letting go isn't throwing.
    const thrown = event.timeStamp - pulledAt < 80 ? pull : 0;
    if (Math.abs(at[2]) > OVER) spin = at[2] > 0 ? 1 : -1;
    else if (Math.abs(thrown) > FLICK) spin = thrown > 0 ? 1 : -1;
    swapped = false;
    if (spin) speed[2] = spin * Math.max(640, Math.min(1500, Math.abs(thrown) * 0.6));
  };

  stage.addEventListener('pointerdown', (event) => {
    const target = event.target as Element;
    if (event.pointerType !== 'mouse' || event.button || calm.matches || spin || !free()) return;
    if (!target.closest('.frame') || target.closest('input, select, textarea')) return;
    // Taken again on its way back, it goes on from there.
    const loose = state === 'loose';
    fromX = event.clientX - at[0];
    fromY = event.clientY - at[1];
    [handX, handY] = [at[0], at[1]];
    [pulled, pulledAt, pull] = [event.clientX, event.timeStamp, 0];
    state = loose ? 'held' : 'pressed';
    addEventListener('pointermove', move);
    addEventListener('pointerup', drop);
    addEventListener('pointercancel', drop);
  });
  // Pictures would be dragged out of the page instead.
  stage.addEventListener('dragstart', (event) => {
    if ((event.target as Element).closest('.frame')) event.preventDefault();
  });
};
