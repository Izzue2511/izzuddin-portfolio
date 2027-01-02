/** Between the list and the street: the phone lies flat, the street opens on its screen, and that grows to fill the window. */

/** How long each part takes, in windows of scrolling. The overlap of the two sections in the stylesheets has to match. */
export const FLAT = 0.35;
export const OPEN = 0.3;
export const GROW = 0.6;

/**
 * Whether there is room for a list beside the phone. Tablets on their side have the width, but the phone would be too small
 * to tap there. The stylesheets repeat this condition and its opposite, so change them together.
 */
export const WIDE = '((min-width: 1101px) or ((min-width: 861px) and (not (pointer: coarse))))';

/** Whether the phone beside the list is the one that turns into the street. Small windows have a phone of their own for it. */
export const joined = matchMedia(`${WIDE} and (prefers-reduced-motion: no-preference)`);

/** Distances from the sides of the window, and how round the corners are. */
export interface Box {
  top: number;
  right: number;
  bottom: number;
  left: number;
  round: number;
}

/** Where the phone's screen and SoloSimple's icon on it are, once the phone lies flat. */
export const locate = (width: number, height: number): { screen: Box; icon: Box; rim: number } | null => {
  const device = document.querySelector<HTMLElement>('.stage .last .device');
  const frame = device?.querySelector<HTMLElement>('.frame');
  const image = device?.querySelector<HTMLElement>('[data-street]');
  if (!device || !frame?.offsetWidth || !image) return null;
  const [wide, high] = [frame.offsetWidth, frame.offsetHeight];
  // The glass is a little nearer than the middle of the phone, so it looks a little larger.
  const near = 1500 / (1500 - wide * 0.026);
  const middle = [device.getBoundingClientRect().left + frame.offsetLeft + wide / 2, frame.offsetTop + high / 2];
  const box = (x: number, y: number, across: number, down: number, round: number): Box => {
    const left = middle[0] + (x - wide / 2) * near;
    const top = middle[1] + (y - high / 2) * near;
    return { top, left, right: width - left - across * near, bottom: height - top - down * near, round: round * near };
  };
  const rim = wide * 0.03;
  return {
    screen: box(rim, rim, wide - rim * 2, high - rim * 2, wide * 0.108),
    icon: box(rim + image.offsetLeft, rim + image.offsetTop, image.offsetWidth, image.offsetHeight, image.offsetWidth * 0.24),
    rim: rim * near,
  };
};
