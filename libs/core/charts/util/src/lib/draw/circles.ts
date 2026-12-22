import { Canvas, ChartSlice, Drawing, Mark, Spot, gapAround } from '../drawing';
import { chartColor, tint } from '../math/colors';
import { onCircle, ringPath } from '../math/paths';
import { listTable } from './bars';

/** Parts of a whole, as a pie or with a hole for the total. */
export function drawPie(
  slices: readonly ChartSlice[],
  canvas: Canvas,
  hole?: { readonly label: string },
): Drawing {
  const { width, height, write } = canvas;
  const center = { x: width / 2, y: height / 2 };
  const outer = Math.min(width, height) / 2 - 2;
  const ring = { center, outer, inner: hole ? outer * 0.66 : 0 };
  const total = slices.reduce((sum, { value }) => sum + Math.max(0, value), 0);
  const parts = turnsOf(slices, total);
  return {
    marks: parts.flatMap(({ from, to }, index) => {
      const path = ringPath(ring, from, to);
      return [{ path, color: chartColor(index) }, gapAround(path)];
    }),
    labels: hole
      ? [
          { ...center, text: write(total), anchor: 'middle', tone: 'big' },
          {
            x: center.x,
            y: center.y + 24,
            text: hole.label,
            anchor: 'middle',
            tone: 'muted',
          },
        ]
      : [],
    spots: parts.map(({ slice, from, to }, index) => ({
      title: slice.label,
      ...onCircle(center, outer * 0.8, (from + to) / 2),
      area: ringPath(ring, from, to),
      entries: [
        {
          value: `${write(slice.value)} (${percent(slice.value, total)})`,
          color: chartColor(index),
        },
      ],
    })),
    legend: slices.map(({ label }, index) => ({
      name: label,
      color: chartColor(index),
    })),
    table: {
      columns: ['', '', ''],
      rows: slices.map(({ label, value }) => [
        label,
        write(value),
        percent(value, total),
      ]),
    },
  };
}

/** A part that has parts of its own. */
export interface NestedSlice extends ChartSlice {
  readonly parts?: readonly ChartSlice[];
}

/** Two rings: the parts, and around each what it is made of. */
export function drawSunburst(
  slices: readonly NestedSlice[],
  canvas: Canvas,
): Drawing {
  const { width, height, write } = canvas;
  const center = { x: width / 2, y: height / 2 };
  const outer = Math.min(width, height) / 2 - 2;
  const inner = { center, inner: outer * 0.3, outer: outer * 0.64 };
  const around = { center, inner: outer * 0.66, outer };
  const total = slices.reduce((sum, { value }) => sum + value, 0);
  const marks: Mark[] = [];
  const spots: Spot[] = [];
  const add = (
    ring: typeof inner,
    { slice, from, to }: Turn,
    color: string,
  ) => {
    const path = ringPath(ring, from, to);
    marks.push({ path, color }, gapAround(path));
    spots.push({
      title: slice.label,
      ...onCircle(center, (ring.inner + ring.outer) / 2, (from + to) / 2),
      area: path,
      entries: [{ value: write(slice.value), color }],
    });
  };
  turnsOf(slices, total).forEach((turn, index) => {
    add(inner, turn, chartColor(index));
    const { parts = [] } = slices[index];
    const size = turn.to - turn.from;
    for (const part of turnsOf(parts, slices[index].value)) {
      const from = turn.from + part.from * size;
      const to = turn.from + part.to * size;
      add(around, { ...part, from, to }, tint(chartColor(index)));
    }
  });
  const flat = slices.flatMap(({ label, value, parts = [] }) => [
    { label, value },
    ...parts.map((part) => ({ ...part, label: `${label}: ${part.label}` })),
  ]);
  return {
    marks,
    spots,
    legend: slices.map(({ label }, index) => ({
      name: label,
      color: chartColor(index),
    })),
    table: listTable(flat, canvas),
  };
}

interface Turn {
  readonly slice: ChartSlice;
  readonly from: number;
  readonly to: number;
}

function turnsOf(slices: readonly ChartSlice[], total: number): Turn[] {
  let at = 0;
  return slices.map((slice) => {
    const from = at;
    at += total ? Math.max(0, slice.value) / total : 0;
    return { slice, from, to: at };
  });
}

function percent(value: number, total: number): string {
  return `${total ? Math.round((value / total) * 100) : 0}%`;
}
