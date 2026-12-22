import { defineInteraction } from '@marketplace/core/interactions/util';

export const viewingImages = defineInteraction({
  name: 'viewing-images',
  choices: [
    'zoom-on-hover',
    'magnifier',
    'lightbox',
    'pinch',
    'swipe-down-to-close',
  ],
  standard: 'lightbox',
});

export type ViewingChoice = (typeof viewingImages.choices)[number];

/** A finger covers what a magnifier would show, and a mouse can't pinch. */
export function choiceFor(
  screen: 'phone' | 'desktop',
  choice: ViewingChoice,
): ViewingChoice {
  if (screen === 'phone') {
    return choice === 'zoom-on-hover' || choice === 'magnifier'
      ? 'pinch'
      : choice;
  }
  if (choice === 'pinch') return 'zoom-on-hover';
  return choice === 'swipe-down-to-close' ? 'lightbox' : choice;
}

/** How large the picture is, and which point of it stays in place, in percent. */
export interface Zoom {
  readonly scale: number;
  readonly x: number;
  readonly y: number;
}

export const NO_ZOOM: Zoom = { scale: 1, x: 50, y: 50 };
export const HOVER_SCALE = 2.5;
const MAX_SCALE = 5;

export function zoomBy(zoom: Zoom, factor: number): Zoom {
  const scale = clamp(zoom.scale * factor, 1, MAX_SCALE);
  return scale === 1 ? NO_ZOOM : { ...zoom, scale };
}

export function moveBy(zoom: Zoom, x: number, y: number): Zoom {
  return {
    ...zoom,
    x: clamp(zoom.x + x, 0, 100),
    y: clamp(zoom.y + y, 0, 100),
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
