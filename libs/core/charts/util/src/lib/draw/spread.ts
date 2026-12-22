import { Canvas, Drawing, Mark } from '../drawing';
import { chartColor, tint } from '../math/colors';
import { circlePath, linePath, rectPath } from '../math/paths';
import { bandScale, extentOf } from '../math/scales';
import { spreadOf } from '../math/statistics';
import { Plot, categoryAxis, createPlot } from './axes';

export interface SampleGroup {
  readonly label: string;
  readonly values: readonly number[];
}

/** What is normal in each group, and what is not. */
export function drawBoxes(
  groups: readonly SampleGroup[],
  canvas: Canvas,
  names: { readonly [K in 'low' | 'median' | 'high']: string },
): Drawing {
  const plot = createPlot(
    canvas,
    extentOf(groups.flatMap(({ values }) => values)),
  );
  const bands = bandScale(groups.length, [plot.left, plot.right], 0.5, 48);
  const color = chartColor(0, 1);
  const spreads = groups.map(({ values }) => spreadOf(values));
  const describe = (spread: (typeof spreads)[number]) =>
    [spread?.low, spread?.median, spread?.high].map((value) =>
      value === undefined ? '–' : canvas.write(value),
    );
  return {
    marks: spreads.flatMap((spread, index): Mark[] => {
      if (!spread) return [];
      const x = bands.start(index);
      const middle = bands.center(index);
      const { low, quarter, median, threeQuarters, high, outliers } = spread;
      return [
        { path: vertical(plot, middle, low, quarter), color, look: 'line' },
        {
          path: vertical(plot, middle, threeQuarters, high),
          color,
          look: 'line',
        },
        {
          path: box(plot, x, bands.width, quarter, threeQuarters),
          color: tint(color),
        },
        {
          path: linePath([
            { x, y: plot.y(median) },
            { x: x + bands.width, y: plot.y(median) },
          ]),
          color,
          look: 'line',
        },
        ...outliers.map((value) => ({
          path: circlePath({ x: middle, y: plot.y(value) }, 4),
          color,
        })),
      ];
    }),
    axes: [
      plot.axis,
      categoryAxis(
        plot,
        groups.map(({ label }) => label),
        bands.center,
      ),
    ],
    spots: groups.map(({ label }, index) => {
      const [low, median, high] = describe(spreads[index]);
      return {
        title: label,
        ...columnSpot(
          plot,
          bands.center(index),
          bands.step,
          spreads[index]?.high,
        ),
        entries: [
          { name: names.high, value: high },
          { name: names.median, value: median },
          { name: names.low, value: low },
        ],
      };
    }),
    table: {
      columns: ['', names.low, names.median, names.high],
      rows: groups.map(({ label }, index) => [
        label,
        ...describe(spreads[index]),
      ]),
    },
  };
}

/** What a price did in one period. */
export interface Candle {
  readonly label: string;
  readonly open: number;
  readonly close: number;
  readonly high: number;
  readonly low: number;
}

/** Hollow when the price went up, filled when it went down. */
export function drawCandles(
  candles: readonly Candle[],
  canvas: Canvas,
  names: { readonly [K in 'open' | 'high' | 'low' | 'close']: string },
): Drawing {
  const plot = createPlot(
    canvas,
    extentOf(candles.flatMap(({ low, high }) => [low, high])),
  );
  const bands = bandScale(candles.length, [plot.left, plot.right], 0.4, 16);
  const parts = ['open', 'high', 'low', 'close'] as const;
  return {
    marks: candles.flatMap(({ open, close, high, low }, index): Mark[] => {
      const isUp = close >= open;
      const color = isUp ? 'var(--color-success)' : 'var(--color-danger)';
      const body = box(plot, bands.start(index), bands.width, open, close);
      return [
        {
          path: vertical(plot, bands.center(index), low, high),
          color,
          look: 'line',
        },
        { path: body, color: isUp ? 'var(--color-surface)' : color },
        { path: body, color, look: 'line' },
      ];
    }),
    axes: [
      plot.axis,
      categoryAxis(
        plot,
        candles.map(({ label }) => label),
        bands.center,
      ),
    ],
    spots: candles.map((candle, index) => ({
      title: candle.label,
      ...columnSpot(plot, bands.center(index), bands.step, candle.high),
      entries: parts.map((part) => ({
        name: names[part],
        value: canvas.write(candle[part]),
      })),
    })),
    table: {
      columns: ['', ...parts.map((part) => names[part])],
      rows: candles.map((candle) => [
        candle.label,
        ...parts.map((part) => canvas.write(candle[part])),
      ]),
    },
  };
}

function vertical({ y }: Plot, x: number, from: number, to: number): string {
  return linePath([
    { x, y: y(from) },
    { x, y: y(to) },
  ]);
}

function box(
  { y }: Plot,
  x: number,
  width: number,
  a: number,
  b: number,
): string {
  const top = Math.min(y(a), y(b));
  const height = Math.max(2, Math.abs(y(a) - y(b)));
  return rectPath({ x, y: top, width, height }, 2);
}

function columnSpot(plot: Plot, x: number, width: number, value?: number) {
  const { top, bottom } = plot;
  return {
    x,
    y: value === undefined ? top : plot.y(value),
    area: rectPath({ x: x - width / 2, y: top, width, height: bottom - top }),
  };
}
