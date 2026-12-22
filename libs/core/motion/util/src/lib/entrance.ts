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

export interface EntrancePlan {
  readonly keyframes: Keyframe[];
  readonly timing: KeyframeAnimationOptions;
}

const STARTS = {
  below: 'translateY(1.5rem)',
  left: 'translateX(-3rem)',
  right: 'translateX(3rem)',
};
/** Later ones appear together, so nobody waits for the end of a long list. */
const LONGEST_ROW = 8;

/**
 * What to animate, in the milliseconds the theme allows. Something is only ever
 * hidden while it moves, so when that goes wrong people still see everything.
 */
export function planEntrance(
  entrance: Entrance,
  duration: number,
  { index = 0, from = 'below' }: EntranceOptions = {},
): EntrancePlan | undefined {
  if (entrance === 'nothing' || !duration) return undefined;
  const place = Math.min(index, LONGEST_ROW);
  return {
    keyframes: [
      { opacity: 0, transform: startOf(entrance, from) },
      { opacity: 1, transform: 'none' },
    ],
    timing: {
      duration,
      delay: entrance === 'one-after-another' ? (place * duration) / 3 : 0,
      easing: 'ease-out',
      fill: 'backwards',
    },
  };
}

function startOf(entrance: Entrance, from: keyof typeof STARTS): string {
  if (entrance === 'fade') return 'none';
  return entrance === 'scale' ? 'scale(0.94)' : STARTS[from];
}
