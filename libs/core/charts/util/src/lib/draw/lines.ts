import { Canvas, ChartSeries, Drawing, Mark, Point, Spot } from '../drawing';
import { chartColor } from '../math/colors';
import {
  areaPath,
  bridgePath,
  circlePath,
  linePath,
  rectPath,
} from '../math/paths';
import { bandScale, extentOf, linearScale } from '../math/scales';
import { stack } from '../math/stack';
import {
  ChartTarget,
  Plot,
  categoryAxis,
  createPlot,
  targetLines,
} from './axes';

export interface SeriesData {
  readonly categories: readonly string[];
  readonly series: readonly ChartSeries[];
  readonly targets?: readonly ChartTarget[];
}

export type LineStyle = 'line' | 'area' | 'stacked';

/** Something over time. */
export function drawLines(
  data: SeriesData,
  canvas: Canvas,
  style: LineStyle = 'line',
): Drawing {
  const { categories, series, targets = [] } = data;
  const stacked = style === 'stacked' ? stack(series) : undefined;
  const plot = createPlot(
    canvas,
    extentOf(
      [
        ...(stacked?.flat(2) ?? series.flatMap(({ values }) => values)),
        ...targets.map(({ value }) => value),
      ],
      { fromZero: style !== 'line' },
    ),
  );
  const x = linearScale(
    [0, Math.max(1, categories.length - 1)],
    [plot.left + 4, plot.right - 4],
  );
  const lineOf = (values: readonly (number | null)[]) =>
    values.map((value, index): Point | null =>
      value === null ? null : { x: x(index), y: plot.y(value) },
    );
  const colors = seriesColors(series);
  const marks = series.flatMap(({ values, isBackground }, index): Mark[] => {
    const color = colors[index];
    const ranges = stacked?.[index];
    const top = lineOf(ranges?.map(([, end]) => end) ?? values);
    const look = isBackground ? 'thin-line' : 'line';
    const line: Mark = { path: linePath(top), color, look };
    if (style === 'line' || isBackground)
      return [...bridges(top, color), line, ...lonelyPoints(top, color)];
    const base = lineOf(ranges?.map(([start]) => start) ?? values.map(() => 0));
    return [{ path: areaPath(top, base), color, look: 'wash' }, line];
  });
  return {
    marks,
    axes: [plot.axis, categoryAxis(plot, categories, x)],
    annotations: targetLines(plot, targets, canvas),
    spots: seriesSpots(data, canvas, plot, (index) => x(index)),
    ...describeSeries(data, canvas),
  };
}

/** A line without axes, small enough to stand next to a number. */
export function drawSparkline(
  values: readonly (number | null)[],
  canvas: Canvas,
): Drawing {
  const { width, height, write } = canvas;
  const x = linearScale([0, Math.max(1, values.length - 1)], [2, width - 5]);
  const y = linearScale(extentOf(values), [height - 5, 5]);
  const points = values.map((value, index) =>
    value === null ? null : { x: x(index), y: y(value) },
  );
  const last = points.findLast((point) => point !== null);
  const color = chartColor(0, 1);
  return {
    marks: [
      ...bridges(points, color),
      { path: linePath(points), color, look: 'line' },
      ...(last ? [{ path: circlePath(last, 4), color }] : []),
    ],
    spots: [],
    table: {
      columns: ['', ''],
      rows: values.map((value, index) => [
        String(index + 1),
        value === null ? '–' : write(value),
      ]),
    },
  };
}

/** A spot for every category that tells the value of each series. */
export function seriesSpots(
  { categories, series }: SeriesData,
  { write }: Canvas,
  plot: Plot,
  place: (index: number) => number,
): Spot[] {
  const colors = seriesColors(series);
  const { step } = bandScale(categories.length, [plot.left, plot.right]);
  return categories.map((title, index) => {
    const known = series.flatMap(({ values }) => values[index] ?? []);
    return {
      title,
      x: place(index),
      y: known.length ? plot.y(Math.max(...known)) : plot.top,
      area: rectPath({
        x: place(index) - step / 2,
        y: plot.top,
        width: step,
        height: plot.bottom - plot.top,
      }),
      entries: series.map(({ name, values }, order) => ({
        name,
        value: writeOrGap(values[index], write),
        color: colors[order],
      })),
    };
  });
}

/** The legend and the table that belong to a list of series. */
export function describeSeries(
  { categories, series }: SeriesData,
  { write }: Canvas,
): Pick<Drawing, 'legend' | 'table'> {
  const colors = seriesColors(series);
  return {
    legend:
      series.length > 1
        ? series.map(({ name }, index) => ({ name, color: colors[index] }))
        : [],
    table: {
      columns: ['', ...series.map(({ name }) => name)],
      rows: categories.map((category, index) => [
        category,
        ...series.map(({ values }) => writeOrGap(values[index], write)),
      ]),
    },
  };
}

/** What is only there to compare with doesn't use up a color. */
function seriesColors(series: readonly ChartSeries[]): readonly string[] {
  const count = series.filter(({ isBackground }) => !isBackground).length;
  let next = 0;
  return series.map(({ isBackground }) =>
    isBackground ? 'var(--color-text-muted)' : chartColor(next++, count),
  );
}

/** Shows where it went while nobody measured, such as on days without a review. */
function bridges(points: readonly (Point | null)[], color: string): Mark[] {
  const path = bridgePath(points);
  return path ? [{ path, color, look: 'bridge' }] : [];
}

/** A value between two gaps has no line to show it. */
function lonelyPoints(
  points: readonly (Point | null)[],
  color: string,
): Mark[] {
  return points.flatMap((point, index) =>
    point && !points[index - 1] && !points[index + 1]
      ? [{ path: circlePath(point, 4), color }]
      : [],
  );
}

function writeOrGap(
  value: number | null | undefined,
  write: Canvas['write'],
): string {
  return value === null || value === undefined ? '–' : write(value);
}
