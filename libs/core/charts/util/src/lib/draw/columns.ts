import { Canvas, ChartSlice, Drawing, Mark } from '../drawing';
import { chartColor } from '../math/colors';
import { columnPath, rectPath } from '../math/paths';
import { bandScale, extentOf } from '../math/scales';
import { runningTotal, stack } from '../math/stack';
import { histogramBins } from '../math/statistics';
import { categoryAxis, createPlot, targetLines } from './axes';
import { SeriesData, describeSeries, seriesSpots } from './lines';

const GAP = 2;
const WIDEST = 40;

/** Amounts next to each other, or on top of each other. */
export function drawColumns(
  data: SeriesData,
  canvas: Canvas,
  isStacked = false,
): Drawing {
  const { categories, series, targets = [] } = data;
  const stacked = isStacked ? stack(series) : undefined;
  const values = stacked?.flat(2) ?? series.flatMap(({ values }) => values);
  const plot = createPlot(
    canvas,
    extentOf([...values, ...targets.map(({ value }) => value)], {
      fromZero: true,
    }),
  );
  const side = isStacked ? 1 : Math.max(1, series.length);
  const bands = bandScale(
    categories.length,
    [plot.left, plot.right],
    0.3,
    WIDEST * side,
  );
  const width = Math.max(1, (bands.width - GAP * (side - 1)) / side);
  const marks = series.flatMap(({ values }, order) =>
    values.flatMap((value, index): Mark[] => {
      if (!value) return [];
      const color = chartColor(order, series.length);
      const x = bands.start(index) + (isStacked ? 0 : order * (width + GAP));
      const [from, to] = stacked?.[order][index] ?? [0, value];
      const isOnTop =
        !isStacked ||
        !series
          .slice(order + 1)
          .some((above) => (above.values[index] ?? 0) * value > 0);
      if (isOnTop)
        return [
          { path: columnPath(x, width, plot.y(from), plot.y(to)), color },
        ];
      const [low, high] = [
        Math.max(plot.y(from), plot.y(to)),
        Math.min(plot.y(from), plot.y(to)),
      ];
      const height = Math.max(1, low - high - GAP);
      return [{ path: rectPath({ x, y: low - height, width, height }), color }];
    }),
  );
  return {
    marks,
    axes: [plot.axis, categoryAxis(plot, categories, bands.center)],
    annotations: targetLines(plot, targets, canvas),
    spots: seriesSpots(data, canvas, plot, bands.center),
    ...describeSeries(data, canvas),
  };
}

export interface WaterfallLabels {
  readonly up: string;
  readonly down: string;
  readonly total: string;
}

/** How one number became another, step by step. */
export function drawWaterfall(
  changes: readonly ChartSlice[],
  canvas: Canvas,
  labels: WaterfallLabels,
): Drawing {
  const ranges = runningTotal(changes.map(({ value }) => value));
  const total = ranges.at(-1)?.[1] ?? 0;
  const steps = [
    ...changes.map((change, index) => ({ ...change, range: ranges[index] })),
    { label: labels.total, value: total, range: [0, total] as const },
  ];
  const plot = createPlot(canvas, extentOf(ranges.flat(), { fromZero: true }));
  const bands = bandScale(steps.length, [plot.left, plot.right], 0.3, WIDEST);
  const colorOf = (index: number, value: number) =>
    index === changes.length
      ? 'var(--color-text-muted)'
      : chartColor(value < 0 ? 1 : 0);
  return {
    marks: steps.map(({ value, range: [from, to] }, index) => ({
      path: columnPath(
        bands.start(index),
        bands.width,
        plot.y(from),
        plot.y(to),
      ),
      color: colorOf(index, value),
    })),
    axes: [
      plot.axis,
      categoryAxis(
        plot,
        steps.map(({ label }) => label),
        bands.center,
      ),
    ],
    spots: steps.map(({ label, value, range }, index) => ({
      title: label,
      x: bands.center(index),
      y: plot.y(Math.max(...range)),
      area: rectPath({
        x: plot.left + index * bands.step,
        y: plot.top,
        width: bands.step,
        height: plot.bottom - plot.top,
      }),
      entries: [{ value: canvas.write(value), color: colorOf(index, value) }],
    })),
    legend: [
      { name: labels.up, color: chartColor(0) },
      { name: labels.down, color: chartColor(1) },
    ],
    table: {
      columns: ['', ''],
      rows: steps.map(({ label, value }) => [label, canvas.write(value)]),
    },
  };
}

/** How often values of each size occur. */
export function drawHistogram(
  values: readonly number[],
  canvas: Canvas,
  bins?: number,
): Drawing {
  const found = histogramBins(values, bins);
  const names = found.map(
    ({ from, to }) => `${canvas.writeShort(from)}–${canvas.writeShort(to)}`,
  );
  const series = [{ name: '', values: found.map(({ count }) => count) }];
  return drawColumns({ categories: names, series }, canvas);
}
