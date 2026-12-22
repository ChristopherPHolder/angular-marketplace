import { Canvas, ChartSlice, Drawing } from '../drawing';
import { chartColor, shade } from '../math/colors';
import { linePath, rectPath, rowPath } from '../math/paths';
import { bandScale, linearScale } from '../math/scales';
import { shorten, textWidth } from './axes';

/** Bars that lie down, for names that are too long to stand below. */
export function drawBars(
  slices: readonly ChartSlice[],
  canvas: Canvas,
): Drawing {
  const names = Math.min(
    textWidth(slices.map(({ label }) => label)) + 10,
    canvas.width * 0.4,
  );
  const numbers =
    textWidth(slices.map(({ value }) => canvas.write(value))) + 10;
  const most = Math.max(...slices.map(({ value }) => value), 1);
  const x = linearScale([0, most], [names, canvas.width - numbers]);
  const bands = bandScale(slices.length, [0, canvas.height], 0.35, 24);
  const color = chartColor(0, 1);
  return {
    marks: slices.map(({ value }, index) => ({
      path: rowPath(
        bands.start(index),
        bands.width,
        x(0),
        x(Math.max(0, value)),
      ),
      color,
    })),
    labels: slices.flatMap(({ label, value }, index) => [
      { x: 0, y: bands.center(index), text: shorten(label, names - 8) },
      {
        x: x(Math.max(0, value)) + 6,
        y: bands.center(index),
        text: canvas.write(value),
        tone: 'muted' as const,
      },
    ]),
    spots: slices.map(({ label, value }, index) => ({
      title: label,
      x: x(Math.max(0, value)),
      y: bands.start(index),
      area: rectPath({
        x: 0,
        y: index * bands.step,
        width: canvas.width,
        height: bands.step,
      }),
      entries: [{ value: canvas.write(value), color }],
    })),
    table: listTable(slices, canvas),
  };
}

export interface BulletData {
  readonly value: number;
  readonly target: number;
  /** Where "poor" and "fair" end, and the end of the scale. */
  readonly ranges: readonly number[];
}

/** One number against its target, on a scale from poor to good. */
export function drawBullet(
  { value, target, ranges }: BulletData,
  canvas: Canvas,
  labels: { readonly value: string; readonly target: string },
): Drawing {
  const { width, height, write } = canvas;
  const end = Math.max(value, target, ...ranges);
  const x = linearScale([0, end], [0, width]);
  const steps = [...ranges].sort((a, b) => b - a);
  const middle = height / 2;
  const thick = Math.min(height, 32);
  const rows = [
    [labels.value, write(value)],
    [labels.target, write(target)],
  ];
  return {
    marks: [
      ...steps.map((range, index) => ({
        path: rectPath(
          { x: 0, y: middle - thick / 2, width: x(range), height: thick },
          4,
        ),
        color: shade(0.08 + index * 0.12, 'var(--color-text-muted)'),
      })),
      {
        path: rowPath(middle - thick / 6, thick / 3, 0, x(value)),
        color: chartColor(0, 1),
      },
      {
        path: linePath([
          { x: x(target), y: middle - thick / 3 },
          { x: x(target), y: middle + thick / 3 },
        ]),
        color: 'var(--color-text)',
        look: 'line',
      },
    ],
    spots: [
      {
        title: '',
        x: x(value),
        y: middle - thick / 2,
        area: rectPath({ x: 0, y: 0, width, height }),
        entries: rows.map(([name, text]) => ({ name, value: text })),
      },
    ],
    table: { columns: ['', ''], rows },
  };
}

/** How many are left after each step. */
export function drawFunnel(
  steps: readonly ChartSlice[],
  canvas: Canvas,
): Drawing {
  const { width, height, write } = canvas;
  const bands = bandScale(steps.length, [0, height], 0);
  const first = steps[0]?.value || 1;
  const names = Math.min(
    textWidth(steps.map(({ label }) => label)) + 12,
    width * 0.4,
  );
  const numbers = 56;
  const center = (names + width - numbers) / 2;
  const sizeOf = (value: number) =>
    (Math.max(0, value) / first) * (width - numbers - names);
  const share = (value: number) => {
    const percent = (value / first) * 100;
    // A few people did get there.
    return percent > 0 && percent < 1 ? '<1%' : `${Math.round(percent)}%`;
  };
  return {
    marks: steps.map(({ value }, index) => ({
      path: rectPath(
        {
          x: center - sizeOf(value) / 2,
          y: bands.start(index) + 1,
          width: Math.max(2, sizeOf(value)),
          height: bands.width - 2,
        },
        4,
      ),
      color: shade(1 - (index / Math.max(1, steps.length)) * 0.6),
    })),
    labels: steps.flatMap(({ label, value }, index) => [
      { x: 0, y: bands.center(index), text: shorten(label, names - 8) },
      {
        x: width,
        y: bands.center(index),
        text: share(value),
        anchor: 'end' as const,
        tone: 'muted' as const,
      },
    ]),
    spots: steps.map(({ label, value }, index) => ({
      title: label,
      x: center,
      y: bands.start(index),
      area: rectPath({
        x: 0,
        y: bands.start(index),
        width,
        height: bands.width,
      }),
      entries: [{ value: `${write(value)} (${share(value)})` }],
    })),
    table: {
      columns: ['', '', ''],
      rows: steps.map(({ label, value }) => [
        label,
        write(value),
        share(value),
      ]),
    },
  };
}

export function listTable(
  slices: readonly ChartSlice[],
  { write }: Canvas,
): Drawing['table'] {
  return {
    columns: ['', ''],
    rows: slices.map(({ label, value }) => [label, write(value)]),
  };
}
