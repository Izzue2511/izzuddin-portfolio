/** The check-in story: what is on the contact's phone follows the step being read. */
const story = document.querySelector<HTMLElement>('.story');
const quiet = matchMedia('(prefers-reduced-motion: reduce)');
const narrow = matchMedia('(max-width: 860px)');
/** SoloSimple waits ten minutes after the chosen time before it tells anyone. */
const TIMES = ['23:58', '00:10', '00:10', '00:10', '00:24'];

if (story) {
  const figure = story.querySelector('figure')!;
  const messages = [...story.querySelectorAll('.alert li')];
  const time = story.querySelector('.alert .time')!;
  const parts = [...story.querySelectorAll('[data-step]')];
  let queued = 0;

  const update = () => {
    queued = 0;
    let step = messages.length;
    if (!quiet.matches) {
      if (narrow.matches) {
        // The phone holds still while the page scrolls past it.
        const box = figure.getBoundingClientRect();
        const share = -box.top / Math.max(1, box.height - innerHeight);
        step = share < -0.2 ? 0 : Math.min(step, 1 + Math.floor((share + 0.2) * messages.length));
      } else {
        step = parts.filter((part) => part.getBoundingClientRect().top < innerHeight * 0.6).length;
      }
    }
    messages.forEach((message, i) => message.classList.toggle('waiting', i >= step));
    time.textContent = TIMES[step];
  };
  const queue = () => {
    if (!queued) queued = requestAnimationFrame(update);
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  quiet.addEventListener('change', queue);
  update();
}
