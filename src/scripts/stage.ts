/** The phone turns to face the pointer, and an app opens when the pointer rests on its name. */

const stage = document.querySelector<HTMLElement>('.stage');
const calm = matchMedia('(prefers-reduced-motion: reduce)');

if (stage) {
  const inputs = [...stage.querySelectorAll<HTMLInputElement>('.pick input')];
  let current = inputs.findIndex((input) => input.checked);
  stage.addEventListener('change', () => {
    const next = inputs.findIndex((input) => input.checked);
    if (next === current) return;
    // Down the list it turns one way, up the list the other.
    stage.style.setProperty('--way', next > current ? '1' : '-1');
    stage.classList.add('turning');
    current = next;
  });

  // The other screens aren't needed for the first view. Fetch them once the page has settled.
  addEventListener('load', () => {
    if (innerWidth <= 860) return;
    setTimeout(() => {
      for (const image of stage.querySelectorAll('img')) image.loading = 'eager';
    }, 1500);
  });

  let resting = 0;
  for (const label of stage.querySelectorAll<HTMLLabelElement>('.pick')) {
    label.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse') return;
      // Wait a moment, so that crossing the list on the way to the phone changes nothing.
      resting = window.setTimeout(() => {
        const input = label.querySelector('input')!;
        if (input.checked) return;
        input.checked = true;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      }, 110);
    });
    label.addEventListener('pointerleave', () => clearTimeout(resting));
  }

  stage.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' || calm.matches) return;
    // Over the phone it lies flat and comes closer, so that it's easy to use.
    const held = (event.target as Element).closest('.frame');
    const across = held ? 0 : event.clientX / innerWidth - 0.5;
    const down = held ? 0 : event.clientY / innerHeight - 0.5;
    stage.style.setProperty('--turn', `${(across * 34).toFixed(1)}deg`);
    stage.style.setProperty('--lean', `${(down * -18).toFixed(1)}deg`);
    stage.style.setProperty('--near', held ? '1.03' : '1');
    stage.style.setProperty('--shine', `${(50 - across * 90).toFixed(0)}%`);
  });
}
