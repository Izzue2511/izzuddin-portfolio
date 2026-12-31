/** The check-in story: each step, as it's read, sends its message to the contact. */
const story = document.querySelector<HTMLElement>('.story');
const quiet = matchMedia('(prefers-reduced-motion: reduce)');
/** Just before the time the traveler chose. */
const EARLY = '23:58';

if (story) {
  const steps = [...story.querySelectorAll('[data-step]')];
  const messages = [...story.querySelectorAll<HTMLElement>('.alert li')];
  const clock = story.querySelector('.alert .time')!;
  let queued = 0;

  const update = () => {
    queued = 0;
    const read = quiet.matches ? steps.length : steps.filter((step) => step.getBoundingClientRect().top < innerHeight * 0.6).length;
    // Large windows show the message on the phone, small ones beside the step.
    for (const list of [steps, messages]) list.forEach((item, i) => item.classList.toggle('waiting', i >= read));
    clock.textContent = messages[read - 1]?.dataset.time ?? EARLY;
  };
  const queue = () => {
    if (!queued) queued = requestAnimationFrame(update);
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  quiet.addEventListener('change', queue);
  update();
}
