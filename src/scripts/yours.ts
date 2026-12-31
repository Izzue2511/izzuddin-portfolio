/** The visitor names their app, and it takes the free place on the phone. Nothing leaves the page. */

/** All of them light enough for black text. */
const TINTS = ['#ffb25c', '#d9f28b', '#ff9f8c', '#83dcc6', '#ffd84d', '#f4aed9', '#93ccff'];

const footer = document.querySelector<HTMLElement>('footer');
if (footer) {
  const field = footer.querySelector<HTMLElement>('.naming')!;
  const input = field.querySelector('input')!;
  const letter = footer.querySelector('.icon b')!;
  const link = footer.querySelector<HTMLAnchorElement>('.write')!;
  const address = link.href;

  const update = () => {
    const name = input.value.trim().replace(/\s+/g, ' ');
    const [first] = name.toUpperCase();
    footer.classList.toggle('named', Boolean(name));
    letter.textContent = first ?? '+';
    // Chosen by the first letter, so that the colour holds still while the rest is typed.
    if (first) footer.style.setProperty('--tint', TINTS[first.codePointAt(0)! % TINTS.length]);
    else footer.style.removeProperty('--tint');
    for (const place of document.querySelectorAll('[data-yours]')) place.textContent = name || 'Your app';
    link.textContent = name ? `Email me about ${name}` : 'Email me';
    link.href = name ? `${address}?subject=${encodeURIComponent(name)}` : address;
  };
  input.addEventListener('input', update);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') link.focus();
  });
  field.hidden = false;
  // A name may still be there after going back to the page.
  update();
}
