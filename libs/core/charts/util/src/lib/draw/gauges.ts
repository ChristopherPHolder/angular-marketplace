import { Canvas, Drawing } from '../drawing';
import { chartColor, tint } from '../math/colors';
import { ringPath } from '../math/paths';

export interface GaugeData {
  readonly value: number;
  readonly max: number;
  readonly min?: number;
}

/** Half a circle that fills up, for a number on a known scale. */
export function drawGauge(data: GaugeData, canvas: Canvas): Drawing {
  const { width, height } = canvas;
  const outer = Math.min(width / 2, height - 24) - 2;
  const center = { x: width / 2, y: outer + 2 };
  const { min = 0, max } = data;
  return {
    ...drawRing(data, canvas, { center, outer }, -0.25, 0.5),
    labels: [
      {
        x: center.x,
        y: center.y - 10,
        text: canvas.write(data.value),
        anchor: 'middle',
        tone: 'big',
      },
      ...[min, max].map((end, index) => ({
        x: center.x + (index ? 1 : -1) * outer * 0.89,
        y: center.y + 14,
        text: canvas.writeShort(end),
        anchor: 'middle' as const,
        tone: 'muted' as const,
      })),
    ],
  };
}

/** A whole circle that fills up, for how much is done. */
export function drawProgressRing(data: GaugeData, canvas: Canvas): Drawing {
  const { width, height } = canvas;
  const center = { x: width / 2, y: height / 2 };
  const outer = Math.min(width, height) / 2 - 2;
  const share = Math.round(shareOf(data) * 100);
  return {
    ...drawRing(data, canvas, { center, outer }, 0, 1),
    labels:
      outer > 24
        ? [{ ...center, text: `${share}%`, anchor: 'middle', tone: 'big' }]
        : [],
  };
}

function drawRing(
  data: GaugeData,
  { write }: Canvas,
  circle: { center: { x: number; y: number }; outer: number },
  start: number,
  turn: number,
): Drawing {
  const ring = { ...circle, inner: circle.outer * 0.78 };
  const share = shareOf(data);
  const color = chartColor(0, 1);
  return {
    marks: [
      { path: ringPath(ring, start, start + turn), color: tint(color) },
      ...(share > 0
        ? [{ path: ringPath(ring, start, start + turn * share), color }]
        : []),
    ],
    spots: [],
    table: {
      columns: ['', ''],
      rows: [[write(data.value), write(data.max)]],
    },
  };
}

function shareOf({ value, min = 0, max }: GaugeData): number {
  return Math.min(1, Math.max(0, (value - min) / (max - min || 1)));
}
