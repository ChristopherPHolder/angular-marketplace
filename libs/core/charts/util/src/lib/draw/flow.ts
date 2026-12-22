import { Canvas, Drawing } from '../drawing';
import { chartColor, tint } from '../math/colors';
import { rectPath } from '../math/paths';
import { shorten } from './axes';

export interface ChartFlow {
  readonly from: string;
  readonly to: string;
  readonly value: number;
}

interface Node {
  readonly name: string;
  readonly column: number;
  readonly value: number;
  readonly index: number;
  y: number;
}

const WIDTH = 10;
const GAP = 12;

/** Where things come from and where they go. Flows only lead forward. */
export function drawFlow(flows: readonly ChartFlow[], canvas: Canvas): Drawing {
  const { width, height, write } = canvas;
  const nodes = placeNodes(flows, height);
  const columns = Math.max(1, ...[...nodes.values()].map((one) => one.column));
  const scale = scaleOf(nodes, height);
  const x = ({ column }: Node) => (column / columns) * (width - WIDTH);
  const used = new Map<string, number>();
  const take = (key: string, start: number, size: number) => {
    const offset = used.get(key) ?? 0;
    used.set(key, offset + size);
    return start + offset;
  };
  const bands = flows.flatMap((flow) => {
    const [from, to] = [nodes.get(flow.from), nodes.get(flow.to)];
    if (!from || !to || to.column <= from.column) return [];
    const size = flow.value * scale;
    const start = take(`${flow.from}>`, from.y, size);
    const end = take(`>${flow.to}`, to.y, size);
    const [left, right] = [x(from) + WIDTH, x(to)];
    const half = (left + right) / 2;
    const path = `M${left} ${start}C${half} ${start} ${half} ${end} ${right} ${end}v${size}C${half} ${end + size} ${half} ${start + size} ${left} ${start + size}Z`;
    return [{ flow, path, from, at: { x: half, y: (start + end) / 2 } }];
  });
  const all = [...nodes.values()];
  return {
    marks: [
      ...bands.map(({ path, from }) => ({
        path,
        color: tint(chartColor(from.index)),
      })),
      ...all.map((node) => ({
        path: rectPath(
          {
            x: x(node),
            y: node.y,
            width: WIDTH,
            height: Math.max(1, node.value * scale),
          },
          2,
        ),
        color: chartColor(node.index),
      })),
    ],
    labels: all.map((node) => {
      const isLast = node.column === columns;
      return {
        x: isLast ? x(node) - 6 : x(node) + WIDTH + 6,
        y: node.y + (node.value * scale) / 2,
        text: shorten(node.name, width / (columns + 1) - WIDTH),
        anchor: isLast ? ('end' as const) : ('start' as const),
      };
    }),
    spots: bands.map(({ flow, path, at }) => ({
      title: `${flow.from} → ${flow.to}`,
      ...at,
      area: path,
      entries: [{ value: write(flow.value) }],
    })),
    table: {
      columns: ['', '', ''],
      rows: flows.map(({ from, to, value }) => [from, to, write(value)]),
    },
  };
}

/** Each node stands one column after the last one that leads to it. */
function placeNodes(
  flows: readonly ChartFlow[],
  height: number,
): Map<string, Node> {
  const names = [...new Set(flows.flatMap(({ from, to }) => [from, to]))];
  const columns = new Map(names.map((name) => [name, 0]));
  // As many rounds as there are names is enough, and ends even in a circle.
  for (let round = 1; round < names.length; round++) {
    for (const { from, to } of flows) {
      const next = Math.min((columns.get(from) ?? 0) + 1, names.length - 1);
      columns.set(to, Math.max(columns.get(to) ?? 0, next));
    }
  }
  const sum = (isPart: (flow: ChartFlow) => boolean) =>
    flows.filter(isPart).reduce((total, { value }) => total + value, 0);
  const nodes = new Map(
    names.map((name, index): [string, Node] => {
      const value = Math.max(
        sum(({ from }) => from === name),
        sum(({ to }) => to === name),
      );
      const column = columns.get(name) ?? 0;
      return [name, { name, index, value, column, y: 0 }];
    }),
  );
  const scale = scaleOf(nodes, height);
  const filled: number[] = [];
  for (const node of nodes.values()) {
    node.y = filled[node.column] ?? 0;
    filled[node.column] = node.y + node.value * scale + GAP;
  }
  return nodes;
}

/** Pixels per unit, so the fullest column fits. */
function scaleOf(nodes: ReadonlyMap<string, Node>, height: number): number {
  const totals: number[] = [];
  const counts: number[] = [];
  for (const { column, value } of nodes.values()) {
    totals[column] = (totals[column] ?? 0) + value;
    counts[column] = (counts[column] ?? 0) + 1;
  }
  const scales = Object.keys(totals).map((column) => {
    const at = Number(column);
    return (height - GAP * (counts[at] - 1)) / (totals[at] || 1);
  });
  return Math.max(0, Math.min(Infinity, ...scales));
}
