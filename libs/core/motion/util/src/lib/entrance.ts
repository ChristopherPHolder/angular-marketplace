import { motionDuration } from './duration';

/** How something can come into view. The names are also what a market chooses from. */
export type Entrance =
  | 'nothing'
  | 'fade'
  | 'slide'
  | 'scale'
  | 'one-after-another';

export interface EntranceOptions {
  /** Its place in a row, for `one-after-another`. */
  readonly index?: number;
  /** Where `slide` starts. */
  readonly from?: 'below' | 'left' | 'right';
}

const STARTS = {
  below: 'translateY(1.5rem)',
  left: 'translateX(-3rem)',
  right: 'translateX(3rem)',
};
/** Later ones appear together, so nobody waits for the end of a long list. */
const LONGEST_ROW = 8;

/**
 * Plays it once. The element is only ever hidden while it moves, so when
 * something goes wrong people still see everything. Browser only.
 */
export function playEntrance(
  element: HTMLElement,
  entrance: Entrance,
  { index = 0, from = 'below' }: EntranceOptions = {},
): Animation | undefined {
  const duration = motionDuration(element);
  if (entrance === 'nothing' || !duration || !element.animate) return undefined;
  const start =
    entrance === 'fade'
      ? 'none'
      : entrance === 'scale'
        ? 'scale(0.94)'
        : STARTS[from];
  const place = Math.min(index, LONGEST_ROW);
  return element.animate(
    [
      { opacity: 0, transform: start },
      { opacity: 1, transform: 'none' },
    ],
    {
      duration,
      delay: entrance === 'one-after-another' ? (place * duration) / 3 : 0,
      easing: 'ease-out',
      fill: 'backwards',
    },
  );
}
