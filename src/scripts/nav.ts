/** The menu steps aside while scrolling down, so that it covers nothing, and returns on the way up. */
const nav = document.querySelector('nav');
let last = scrollY;
if (nav) {
  addEventListener(
    'scroll',
    () => {
      if (Math.abs(scrollY - last) < 6) return;
      nav.classList.toggle('away', scrollY > last && scrollY > 200);
      last = scrollY;
    },
    { passive: true },
  );
}
