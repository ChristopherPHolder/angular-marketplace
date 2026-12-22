export type SwipeDirection = 'left' | 'right' | 'up' | 'down';

export interface Offset {
  /** Pixels to the right. */
  readonly x: number;
  /** Pixels down. */
  readonly y: number;
}

const FAR = 60;
const SHORT = 20;
/** Pixels per millisecond. */
const FAST = 0.4;

/** What a finger did, if it was far or fast enough to mean something. */
export function swipeDirection(
  { x, y }: Offset,
  milliseconds: number,
): SwipeDirection | undefined {
  const distance = Math.max(Math.abs(x), Math.abs(y));
  const isFlick = distance >= SHORT && distance / milliseconds >= FAST;
  if (distance < FAR && !isFlick) return undefined;
  if (Math.abs(x) > Math.abs(y)) return x < 0 ? 'left' : 'right';
  return y < 0 ? 'up' : 'down';
}
