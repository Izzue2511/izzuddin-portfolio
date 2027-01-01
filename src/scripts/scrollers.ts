/**
 * Rows that scroll sideways on small screens need keyboard focus, so arrow keys can move them.
 * Where a row fits, focus would do nothing, so it's taken away. Without this script it stays.
 */
const widths = new ResizeObserver((entries) => {
  for (const { target } of entries) {
    if (target.scrollWidth > target.clientWidth) target.setAttribute('tabindex', '0');
    else target.removeAttribute('tabindex');
  }
});
for (const row of document.querySelectorAll('.row')) widths.observe(row);

/** On small screens each row says how much more there is, and can be moved without swiping. Its part of the page takes the colour of the app in view. */
for (const pager of document.querySelectorAll<HTMLElement>('.pager')) {
  const row = pager.nextElementSibling as HTMLElement;
  const cards = [...row.children] as HTMLElement[];
  const count = pager.querySelector('p')!;
  const [back, on] = pager.querySelectorAll('button');
  const ground = row.closest<HTMLElement>('.work, .stage')!;
  // The street starts on the colour that the last row ends with.
  const grounds = ground.matches('.work') ? [ground, document.querySelector<HTMLElement>('.crossing')!] : [ground];
  let current = 0;

  const show = () => {
    count.textContent = `${current + 1} of ${cards.length}`;
    back.disabled = current === 0;
    on.disabled = current === cards.length - 1;
    for (const each of grounds) each.style.setProperty('--now', cards[current].style.getPropertyValue('--tint'));
  };
  const move = (by: number) => {
    const card = cards[Math.min(cards.length - 1, Math.max(0, current + by))];
    // The row's own scrolling, so that the page stays where it is.
    row.scrollBy({ left: card.getBoundingClientRect().left - cards[0].getBoundingClientRect().left - row.scrollLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  back.addEventListener('click', () => move(-1));
  on.addEventListener('click', () => move(1));

  row.addEventListener(
    'scroll',
    () => {
      const start = row.getBoundingClientRect().left;
      const atEnd = row.scrollLeft + row.clientWidth > row.scrollWidth - 4;
      const next = atEnd ? cards.length - 1 : cards.findIndex((card) => card.getBoundingClientRect().right - start > card.offsetWidth * 0.5);
      if (next === current || next < 0) return;
      current = next;
      show();
    },
    { passive: true },
  );
}
