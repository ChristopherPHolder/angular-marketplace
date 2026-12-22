import { Annotation, Axis, Canvas } from '../drawing';
import { Range, Scale, linearScale, niceTicks } from '../math/scales';

const LETTER = 7;
const LINE = 24;

/** The part of the canvas between the axes. */
export interface Plot {
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly bottom: number;
  /** From a value to its height. */
  readonly y: Scale;
  readonly axis: Axis;
}

/** Something to compare with, such as last year's average. */
export interface ChartTarget {
  readonly name: string;
  readonly value: number;
}

/** Makes room for the axes and rounds the values up to clean numbers. */
export function createPlot(canvas: Canvas, values: Range): Plot {
  const ticks = niceTicks(values, canvas.height > 180 ? 4 : 2);
  const texts = ticks.map(canvas.writeShort);
  const left = textWidth(texts) + 8;
  const right = canvas.width - 8;
  const top = 10;
  const bottom = canvas.height - LINE;
  const y = linearScale([ticks[0], ticks[ticks.length - 1]], [bottom, top]);
  const axis: Axis = {
    side: 'left',
    position: left - 8,
    reach: right,
    ticks: ticks.map((tick, index) => ({ at: y(tick), text: texts[index] })),
  };
  return { left, right, top, bottom, y, axis };
}

/** Names below the plot. Leaves some out when they would touch. */
export function categoryAxis(
  plot: Plot,
  names: readonly string[],
  place: (index: number) => number,
): Axis {
  const room = (plot.right - plot.left) / Math.max(1, names.length);
  const every = Math.max(1, Math.ceil((textWidth(names) + 12) / room));
  return {
    side: 'bottom',
    position: plot.bottom,
    ticks: names
      .map((text, index) => ({ text, at: place(index) }))
      .filter((_, index) => index % every === 0),
  };
}

export function targetLines(
  plot: Plot,
  targets: readonly ChartTarget[],
  { write }: Canvas,
): Annotation[] {
  return targets.map(({ name, value }) => ({
    text: `${name} ${write(value)}`,
    from: { x: plot.left, y: plot.y(value) },
    to: { x: plot.right, y: plot.y(value) },
  }));
}

/** A guess that is good enough to leave room: the server can't measure text. */
export function textWidth(texts: readonly string[]): number {
  return Math.max(0, ...texts.map((text) => text.length * LETTER));
}

/** Cuts a name that is longer than its place. The table has all of it. */
export function shorten(text: string, room: number): string {
  const letters = Math.floor(room / LETTER);
  if (text.length <= letters) return text;
  return letters > 3 ? `${text.slice(0, letters - 1)}…` : '';
}
