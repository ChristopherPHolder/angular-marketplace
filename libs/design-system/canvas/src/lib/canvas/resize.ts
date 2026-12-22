import { Rectangle, Size } from '@marketplace/toolkit/geometry';
import { Point } from './view';

/** Which edge or corner somebody pulls at: `{ x: 1, y: 0 }` is the right edge. */
export interface Grip {
  readonly x: -1 | 0 | 1;
  readonly y: -1 | 0 | 1;
}

export const GRIPS: readonly Grip[] = [
  { x: -1, y: -1 },
  { x: 0, y: -1 },
  { x: 1, y: -1 },
  { x: 1, y: 0 },
  { x: 1, y: 1 },
  { x: 0, y: 1 },
  { x: -1, y: 1 },
  { x: -1, y: 0 },
];

export interface ResizeLimits {
  /** Everything has to stay between zero and this. */
  readonly room: Size;
  /** Smaller than this, nobody could take hold of it again. */
  readonly least: number;
  /** Width divided by height, when that has to stay. */
  readonly ratio?: number;
}

/** What becomes of a box when a grip moves. The other side stays where it is. */
export function resizeBox(
  box: Rectangle,
  grip: Grip,
  by: Point,
  { room, least, ratio }: ResizeLimits,
): Rectangle {
  const across = {
    grip: grip.x,
    start: box.x,
    size: box.width,
    room: room.width,
  };
  const down = {
    grip: grip.y,
    start: box.y,
    size: box.height,
    room: room.height,
  };
  let width = box.width + grip.x * by.x;
  let height = box.height + grip.y * by.y;
  if (ratio) {
    // Whichever way was pulled farther decides. An edge has only one way.
    const isWide = grip.y === 0 || (grip.x !== 0 && width / height > ratio);
    const wanted = isWide ? width : height * ratio;
    const most = Math.min(mostOf(across), mostOf(down) * ratio);
    width = between(wanted, least * Math.max(1, ratio), most);
    height = width / ratio;
  } else {
    width = between(width, least, mostOf(across));
    height = between(height, least, mostOf(down));
  }
  return { x: startOf(across, width), y: startOf(down, height), width, height };
}

/** One direction of a box. */
interface Side {
  readonly grip: -1 | 0 | 1;
  readonly start: number;
  readonly size: number;
  readonly room: number;
}

/** Until it reaches the end of the room, away from what stays. */
function mostOf({ grip, start, size, room }: Side): number {
  if (grip === 1) return room - start;
  if (grip === -1) return start + size;
  const middle = start + size / 2;
  return 2 * Math.min(middle, room - middle);
}

function startOf({ grip, start, size }: Side, next: number): number {
  if (grip === 1) return start;
  if (grip === -1) return start + size - next;
  return start + (size - next) / 2;
}

const between = (value: number, low: number, high: number) =>
  Math.min(high, Math.max(low, value));
