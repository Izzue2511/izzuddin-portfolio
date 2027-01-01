/** SoloSimple's story: each question, as it's read, lights up and pushes its answer onto the phone. */
const story = document.querySelector<HTMLElement>('.story');

if (story) {
  const asked = [...story.querySelectorAll('.step')];
  const answers = [...story.querySelectorAll('.told .answer')];
  let queued = 0;

  const update = () => {
    queued = 0;
    // Measuring a question makes the browser lay out the whole story, so wait until it's in the window.
    const box = story.getBoundingClientRect();
    const near = box.top < innerHeight && box.bottom > 0;
    const read = near ? asked.filter((step) => step.getBoundingClientRect().top < innerHeight * 0.6).length : box.top > 0 ? 0 : asked.length;
    asked.forEach((step, i) => step.classList.toggle('waiting', i >= read));
    // The phone is never empty.
    answers.forEach((answer, i) => answer.classList.toggle('waiting', i >= Math.max(read, 1)));
  };
  const queue = () => {
    if (!queued) queued = requestAnimationFrame(update);
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  update();
}

export {};
