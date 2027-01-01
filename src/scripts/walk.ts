/**
 * "You" walks on after the street. The dot steps off the pavement into the dark, and its light grows with every day of
 * the trip, until the question it walks past can be answered. Then it goes along the side of the page on large windows,
 * and at the end to the free place for the visitor's app. With reduced motion nobody walks.
 */

const quiet = matchMedia('(prefers-reduced-motion: reduce)');
/** Enough room at the side of the page for the dot and the word in it. */
const roomy = matchMedia('(min-width: 1101px)');

/** How much of the space beside the page the dot takes, and the most, in pixels. */
const ASIDE = 0.7;
const WIDEST = 46;
/** How much of the free place it takes when it arrives there. */
const HOME = 0.56;
/** How much of the way is over when the trip is. The rest gives time to read the answer. */
const THERE = 0.84;
/** How many days the trip has. */
const DAYS = 11;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const mix = (from: number, to: number, share: number) => from + (to - from) * share;
/** Starts and stops gently. */
const ease = (share: number) => share * share * (3 - 2 * share);

const find = <E extends HTMLElement>(selector: string) => document.querySelector<E>(selector);
const walker = find('.walker');
const street = find('.crossing .scene');
const you = find('.crossing .you');
const pavement = find('.crossing .far');
const night = find('.night');
const safe = find('[data-safe]');
const field = find('.write-note');
const footer = find('footer');

if (walker && street && you && pavement && night && safe && footer) {
  const sky = night.querySelector<HTMLElement>('.evening')!;
  const words = night.querySelector<HTMLElement>('h2')!;
  const path = night.querySelector<HTMLElement>('.path')!;
  const ring = path.querySelector<HTMLElement>('i')!;
  const day = walker.querySelector<HTMLElement>('b')!;
  const icon = footer.querySelector<HTMLElement>('.icon b')!;
  let queued = 0;
  let size = 0;
  let stood = '';

  const put = (x: number, y: number, width: number) => {
    walker.style.transform = `translate(${(x - size / 2).toFixed(1)}px, ${(y - size / 2).toFixed(1)}px) scale(${(width / size).toFixed(3)})`;
  };

  /** Off the pavement, and along the evening. Returns false once it's out of sight. */
  const evening = (passed: number, stand: number) => {
    const line = path.getBoundingClientRect();
    if (line.bottom < -size) return false;
    const due = ring.getBoundingClientRect();
    // Where the dot would be if the street hadn't let go of it. After a flick it's not on the pavement yet, but by now
    // it should be.
    const from = { x: stand, y: street.offsetHeight - pavement.offsetHeight / 2 };
    const end = { x: due.left + due.width / 2, y: due.top + due.height / 2 };
    // It waits at its height in the window until the path comes up to it, then it goes along.
    const caught = street.offsetHeight + (end.y - sky.getBoundingClientRect().top) - from.y;
    const gone = clamp((passed - caught) / (night.offsetHeight - caught) / THERE);
    const x = mix(from.x, end.x, gone);
    const y = Math.min(from.y, end.y);
    put(x, y, size);

    day.textContent = `Day ${1 + Math.round(clamp((x - line.left) / (end.x - line.left)) * (DAYS - 1))}`;
    night.classList.toggle('there', gone === 1);
    const area = sky.getBoundingClientRect();
    const box = words.getBoundingClientRect();
    const reach = Math.hypot(area.width, area.height) * (0.3 + 2.2 * gone ** 1.4);
    for (const [element, corner] of [[sky, area], [words, box]] as const) {
      element.style.setProperty('--x', `${(x - corner.left).toFixed(1)}px`);
      element.style.setProperty('--y', `${(y - corner.top).toFixed(1)}px`);
      element.style.setProperty('--reach', `${reach.toFixed(1)}px`);
    }
    return true;
  };

  /** Beside the page, then over the top of the last section and down into the free place. */
  const back = () => {
    const place = icon.getBoundingClientRect();
    const x = place.left + place.width / 2;
    const y = place.top + place.height / 2;
    const end = footer.getBoundingClientRect();
    const left = end.bottom - innerHeight;
    const near = clamp(1 - left / (innerHeight * 0.45));
    walker.classList.add('aside');
    walker.classList.toggle('home', near > 0);
    // Next to the field for a note it would look like something to pick.
    const beside = field?.getBoundingClientRect();
    if (!near && beside && Math.abs(innerHeight - beside.top - beside.bottom) < beside.height + 110) return false;
    if (!roomy.matches) {
      if (!near) return false;
      put(x, y, place.width * HOME * ease(near));
      footer.classList.toggle('met', near > 0.15);
      return true;
    }
    const over = end.top + parseFloat(getComputedStyle(footer).paddingTop) / 2;
    const down = ease(clamp((near - 0.55) / 0.4));
    const beyond = parseFloat(getComputedStyle(footer).paddingLeft);
    put(
      mix(beyond * 0.42, x, ease(clamp((near - 0.12) / 0.5))),
      mix(mix(innerHeight / 2, over, ease(clamp(near / 0.2))), y, down),
      mix(Math.min(WIDEST, beyond * ASIDE), place.width * HOME, down),
    );
    // The plus in the free place makes way, or it would stick out behind the dot.
    footer.classList.toggle('met', down > 0);
    return true;
  };

  const update = () => {
    queued = 0;
    const passed = quiet.matches ? 0 : -street.getBoundingClientRect().top;
    const dot = you.getBoundingClientRect();
    // Not the size in the window: after a jump over the street, its phone may not have opened yet.
    if (passed > 0 && you.offsetWidth !== size) {
      size = you.offsetWidth;
      walker.style.fontSize = `${size / 2.8}px`;
    }
    const stand = dot.left + dot.width / 2;
    // The street's dot may still be on its way, and after a jump the sections still find their heights. Keep up with them.
    // Before the street there is nothing to follow, and measuring the path would lay out the whole story.
    if (passed > 0) {
      const now = `${stand.toFixed(1)} ${path.getBoundingClientRect().top.toFixed(1)} ${footer.getBoundingClientRect().top.toFixed(1)}`;
      if (now !== stood) queue();
      stood = now;
    }
    const after = passed > 0 && safe.getBoundingClientRect().top < innerHeight * 0.6;
    const seen = passed > 0 && (after ? back() : evening(passed, stand));
    if (!after) walker.classList.remove('aside', 'home');
    you.classList.toggle('left', passed > 0);
    walker.classList.toggle('seen', seen);
  };
  const queue = () => {
    if (!queued) queued = requestAnimationFrame(update);
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  quiet.addEventListener('change', queue);
  walker.hidden = false;
  update();
}

export {};
