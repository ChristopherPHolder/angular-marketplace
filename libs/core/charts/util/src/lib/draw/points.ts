import { Canvas, Drawing, Point, gapAround } from '../drawing';
import { chartColor } from '../math/colors';
import { circlePath } from '../math/paths';
import { extentOf, linearScale, niceTicks } from '../math/scales';
import { createPlot } from './axes';

export interface ChartPoint extends Point {
  readonly label: string;
  /** Points of the same group share a color. Three groups at most. */
  readonly group?: string;
  /** For bubbles: how large it is. */
  readonly size?: number;
}

/** Whether two numbers have something to do with each other. */
export function drawPoints(
  points: readonly ChartPoint[],
  canvas: Canvas,
  names: { readonly x: string; readonly y: string; readonly size?: string },
): Drawing {
  const { write, writeShort } = canvas;
  const plot = createPlot(canvas, extentOf(points.map(({ y }) => y)));
  const ticks = niceTicks(
    extentOf(points.map(({ x }) => x)),
    Math.max(2, Math.floor(canvas.width / 120)),
  );
  const x = linearScale(
    [ticks[0], ticks[ticks.length - 1]],
    [plot.left + 8, plot.right - 16],
  );
  const largest = Math.max(1, ...points.map(({ size }) => size ?? 0));
  // People compare surfaces, so the surface grows with the value.
  const radius = ({ size }: ChartPoint) =>
    size === undefined ? 5 : 4 + Math.sqrt(size / largest) * 20;
  const groups = [...new Set(points.map(({ group }) => group ?? ''))];
  const colorOf = ({ group = '' }: ChartPoint) =>
    chartColor(groups.indexOf(group), groups.length);
  // The small ones on top, or nobody could point at them.
  const placed = points
    .map((point) => ({
      point,
      at: { x: x(point.x), y: plot.y(point.y) },
    }))
    .sort((a, b) => radius(b.point) - radius(a.point));
  const entriesOf = (point: ChartPoint) => [
    { name: names.x, value: write(point.x) },
    { name: names.y, value: write(point.y) },
    ...(names.size && point.size !== undefined
      ? [{ name: names.size, value: write(point.size) }]
      : []),
  ];
  return {
    marks: placed.flatMap(({ point, at }) => {
      const path = circlePath(at, radius(point));
      return [gapAround(path), { path, color: colorOf(point) }];
    }),
    axes: [
      plot.axis,
      {
        side: 'bottom',
        position: plot.bottom,
        ticks: ticks.map((tick) => ({ at: x(tick), text: writeShort(tick) })),
      },
    ],
    spots: placed.map(({ point, at }) => ({
      title: point.label,
      ...at,
      area: circlePath(at, Math.max(12, radius(point))),
      entries: entriesOf(point),
    })),
    legend:
      groups.length > 1
        ? groups.map((name, index) => ({ name, color: chartColor(index) }))
        : [],
    table: {
      columns: ['', names.x, names.y, ...(names.size ? [names.size] : [])],
      rows: points.map((point) => [
        point.label,
        ...entriesOf(point).map(({ value }) => value),
      ]),
    },
  };
}
