import { Canvas, Drawing } from '../drawing';
import { chartColor } from '../math/colors';
import { circlePath, linePath, onCircle, polygonPath } from '../math/paths';
import { extentOf, niceTicks } from '../math/scales';
import { SeriesData, describeSeries } from './lines';

const RINGS = [0.25, 0.5, 0.75, 1];

/** The profile of something on several scales that share the same unit. */
export function drawRadar(data: SeriesData, canvas: Canvas): Drawing {
  const { categories, series } = data;
  const { width, height, write } = canvas;
  const center = { x: width / 2, y: height / 2 };
  const outer = Math.max(20, Math.min(width / 2 - 60, height / 2 - 24));
  const all = series.flatMap(({ values }) => values);
  const most = niceTicks(extentOf(all, { fromZero: true })).at(-1) ?? 1;
  const turn = (index: number) => index / categories.length;
  const place = (index: number, value: number | null) =>
    onCircle(center, (Math.max(0, value ?? 0) / most) * outer, turn(index));
  const names = categories.map((text, index) => {
    const at = onCircle(center, outer + 14, turn(index));
    const side = Math.round((at.x - center.x) / outer);
    const anchor = side > 0 ? 'start' : side < 0 ? 'end' : 'middle';
    return { ...at, text, anchor, tone: 'muted' } as const;
  });
  return {
    marks: [
      ...RINGS.map((ring) => ({
        path: polygonPath(
          categories.map((_, index) =>
            onCircle(center, outer * ring, turn(index)),
          ),
        ),
        color: 'var(--color-border)',
        look: 'thin-line' as const,
      })),
      ...categories.map((_, index) => ({
        path: linePath([center, onCircle(center, outer, turn(index))]),
        color: 'var(--color-border)',
        look: 'thin-line' as const,
      })),
      ...series.flatMap(({ values }, index) => {
        const path = polygonPath(values.map((value, at) => place(at, value)));
        const color = chartColor(index, series.length);
        return [
          { path, color, look: 'wash' as const },
          { path, color, look: 'line' as const },
        ];
      }),
    ],
    labels: names,
    spots: categories.map((title, index) => {
      const values = series.map((one) => one.values[index] ?? null);
      const at = place(index, Math.max(...values.map((value) => value ?? 0)));
      return {
        title,
        ...at,
        area: circlePath(at, 16),
        entries: series.map(({ name }, order) => ({
          name,
          value: write(values[order] ?? 0),
          color: chartColor(order, series.length),
        })),
      };
    }),
    ...describeSeries(data, canvas),
  };
}
