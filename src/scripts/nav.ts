/**
 * The menu scrolls away with the headline, so that it never covers it. After that it steps aside while scrolling down
 * and returns on the way up.
 */
const nav = document.querySelector('nav');
const headline = document.querySelector('h1');
/** On the way up, it leaves this far before the headline comes back. */
const AHEAD = 340;
/** Scrolled this far, it's above the window. */
const GONE = 80;
if (nav && headline) {
  let last = scrollY;
  const update = () => {
    const below = -headline.getBoundingClientRect().bottom;
    const still = below < 0;
    if (!still && Math.abs(scrollY - last) < 6) return;
    nav.classList.toggle('still', still);
    nav.classList.toggle('away', still ? scrollY > GONE : scrollY > last || below < AHEAD);
    last = scrollY;
  };
  addEventListener('scroll', update, { passive: true });
  update();
}
