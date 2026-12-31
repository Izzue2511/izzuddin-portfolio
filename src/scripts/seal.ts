/** Under the glass: the visitor writes a note, and sees what would reach the server. Nothing leaves the page. */
import { makeCode, makeKey, seal } from './sealing';

const note = document.querySelector<HTMLInputElement>('#note')!;
const code = document.querySelector<HTMLElement>('.code')!;
const kept = document.querySelector<HTMLElement>('.bytes')!;

/** Browsers offer this only on a secure address. Elsewhere the example stays. */
if (globalThis.crypto?.subtle) {
  code.textContent = makeCode();
  const key = makeKey(code.textContent);
  let latest = 0;
  const update = async () => {
    const mine = ++latest;
    const sealed = await seal(note.value, await key);
    // A slower, older one must not replace a newer one.
    if (mine === latest) kept.textContent = sealed;
  };
  note.readOnly = false;
  note.addEventListener('input', update);
  update();

  // Sealed again and again as it comes into view, to show that the same note never looks the same twice.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    new IntersectionObserver(
      ([entry], seen) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        let left = 12;
        const again = setInterval(() => {
          update();
          if (!--left) clearInterval(again);
        }, 80);
      },
      { threshold: 0.6 },
    ).observe(kept);
}
