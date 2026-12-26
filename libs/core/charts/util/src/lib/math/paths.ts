import { Point } from '../drawing';

const TURN = Math.PI * 2;

/** A line through the points. `null` lifts the pen. */
export function linePath(points: readonly (Point | null)[]): string {
  return points
    .map((point, index) => {
      if (!point) return '';
      const start = points[index - 1] ? 'L' : 'M';
      return `${start}${at(point)}`;
    })
    .join('');
}

/** From one stretch of a line to the next, where nothing is known in between. */
export function bridgePath(points: readonly (Point | null)[]): string {
  const known = points.flatMap((point, index) =>
    point ? { point, index } : [],
  );
  return known
    .slice(1)
    .map((next, order) => {
      const last = known[order];
      const isGap = next.index - last.index > 1;
      return isGap ? linePath([last.point, next.point]) : '';
    })
    .join('');
}

/** The surface between two lines, each stretch without gaps on its own. */
export function areaPath(
  top: readonly (Point | null)[],
  bottom: readonly (Point | null)[],
): string {
  const stretches: Point[][] = [[]];
  const below: Point[][] = [[]];
  top.forEach((point, index) => {
    const under = bottom[index];
    if (point && under) {
      stretches[stretches.length - 1].push(point);
      below[below.length - 1].push(under);
    } else {
      stretches.push([]);
      below.push([]);
    }
  });
  return stretches
    .map((stretch, index) =>
      polygonPath([...stretch, ...below[index].reverse()]),
    )
    .join('');
}

export function polygonPath(points: readonly Point[]): string {
  return points.length ? `${linePath(points)}Z` : '';
}

export interface Box extends Point {
  readonly width: number;
  readonly height: number;
}

export function rectPath({ x, y, width, height }: Box, radius = 0): string {
  const r = Math.min(radius, width / 2, height / 2);
  return `M${num(x + r)} ${num(y)}h${num(width - 2 * r)}${corner(r, r, r)}v${num(height - 2 * r)}${corner(r, -r, r)}h${num(2 * r - width)}${corner(r, -r, -r)}v${num(2 * r - height)}${corner(r, r, -r)}Z`;
}

/** A column from its base to its value: round at the value, flat at the base. */
export function columnPath(
  x: number,
  width: number,
  base: number,
  value: number,
): string {
  const r = Math.min(4, width / 2, Math.abs(value - base));
  const toBase = value < base ? r : -r;
  return `M${num(x)} ${num(base)}V${num(value + toBase)}Q${num(x)} ${num(value)} ${num(x + r)} ${num(value)}H${num(x + width - r)}Q${num(x + width)} ${num(value)} ${num(x + width)} ${num(value + toBase)}V${num(base)}Z`;
}

/** The same lying down. */
export function rowPath(
  y: number,
  height: number,
  base: number,
  value: number,
): string {
  const r = Math.min(4, height / 2, Math.abs(value - base));
  const toBase = value < base ? r : -r;
  return `M${num(base)} ${num(y)}H${num(value + toBase)}Q${num(value)} ${num(y)} ${num(value)} ${num(y + r)}V${num(y + height - r)}Q${num(value)} ${num(y + height)} ${num(value + toBase)} ${num(y + height)}H${num(base)}Z`;
}

export function circlePath({ x, y }: Point, radius: number): string {
  const r = num(radius);
  return `M${num(x - radius)} ${num(y)}a${r} ${r} 0 1 0 ${num(2 * radius)} 0a${r} ${r} 0 1 0 ${num(-2 * radius)} 0Z`;
}

/** A place on a circle. Turns count from the top, clockwise. */
export function onCircle(center: Point, radius: number, turn: number): Point {
  const angle = turn * TURN - TURN / 4;
  return {
    x: center.x + Math.cos(angle) * radius,
    y: center.y + Math.sin(angle) * radius,
  };
}

export interface Ring {
  readonly center: Point;
  /** Zero for a slice of a pie. */
  readonly inner: number;
  readonly outer: number;
}

/** A part of a ring, from one turn to another: `ringPath(ring, 0, 0.25)`. */
export function ringPath(ring: Ring, from: number, to: number): string {
  const { center, inner, outer } = ring;
  if (to - from >= 1) {
    return `${ringPath(ring, 0, 0.5)}${ringPath(ring, 0.5, 0.9999)}`;
  }
  const large = to - from > 0.5 ? 1 : 0;
  const place = (radius: number, turn: number) =>
    at(onCircle(center, radius, turn));
  const back =
    inner > 0
      ? `L${place(inner, to)}A${num(inner)} ${num(inner)} 0 ${large} 0 ${place(inner, from)}`
      : `L${at(center)}`;
  return `M${place(outer, from)}A${num(outer)} ${num(outer)} 0 ${large} 1 ${place(outer, to)}${back}Z`;
}

function corner(radius: number, x: number, y: number): string {
  return radius
    ? `a${num(radius)} ${num(radius)} 0 0 1 ${num(x)} ${num(y)}`
    : '';
}

const at = ({ x, y }: Point) => `${num(x)} ${num(y)}`;
/** A tenth of a pixel is enough, and keeps the server's page small. */
const num = (value: number) => Math.round(value * 10) / 10;
