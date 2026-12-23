import { Size } from '@marketplace/toolkit/geometry';
import { PictureMark } from '@marketplace/content/media/util';

/** A mark in the pixels of the picture, ready to be drawn. */
export interface MarkShape {
  readonly mark: PictureMark;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly centerX: number;
  readonly centerY: number;
  /** Of a line. */
  readonly thick: number;
  /** For an arrow: its line, and its two sides. */
  readonly path: string;
  readonly letters: number;
  /** Behind letters and lines, so that they stand out on everything. */
  readonly edge: string;
}

export function shapeOf(mark: PictureMark, size: Size): MarkShape {
  const x = mark.x * size.width;
  const y = mark.y * size.height;
  const width = mark.width * size.width;
  const height = mark.height * size.height;
  const thick = Math.max(size.width, size.height) * 0.006;
  return {
    mark,
    x,
    y,
    width,
    height,
    centerX: x + width / 2,
    centerY: y + height / 2,
    thick,
    path:
      mark.kind === 'arrow' ? arrow(mark, { x, y, width, height }, thick) : '',
    letters: lettersIn(mark, width, height),
    edge: isLight(mark.color) ? '#111827' : '#ffffff',
  };
}

function arrow(
  { tip = { x: 1, y: 0 } }: PictureMark,
  { x, y, width, height }: { x: number; y: number } & Size,
  thick: number,
): string {
  const to = { x: x + tip.x * width, y: y + tip.y * height };
  const from = { x: x + (1 - tip.x) * width, y: y + (1 - tip.y) * height };
  const angle = Math.atan2(to.y - from.y, to.x - from.x);
  const length = Math.min(thick * 5, Math.hypot(width, height) / 2);
  const side = (turn: number) =>
    at({
      x: to.x - length * Math.cos(angle + turn),
      y: to.y - length * Math.sin(angle + turn),
    });
  return `M${at(from)}L${at(to)}M${side(0.55)}L${at(to)}L${side(-0.55)}`;
}

/** As large as the part it is in, and never out of it. A letter is about 0.6 as wide as it is tall. */
function lettersIn(
  { kind, text = '' }: PictureMark,
  width: number,
  height: number,
): number {
  if (kind === 'number') return height * (text.length > 1 ? 0.5 : 0.62);
  return Math.min(height * 0.8, width / (0.6 * Math.max(1, text.length)));
}

/** Of a color written as `#rrggbb`. Everything else counts as dark. */
function isLight(color: string): boolean {
  const [, red, green, blue] =
    /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(color) ?? [];
  if (!blue) return false;
  const [r, g, b] = [red, green, blue].map((part) => parseInt(part, 16));
  return 0.299 * r + 0.587 * g + 0.114 * b > 160;
}

const at = ({ x, y }: { x: number; y: number }) =>
  `${Number(x.toFixed(2))} ${Number(y.toFixed(2))}`;
