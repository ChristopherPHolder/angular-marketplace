import { STEP_SIZE, Spot } from './edit-flow';
import { Flow, FlowPort, FlowStep, portsOf, stepOf } from './flow';

export interface FlowPoint {
  readonly x: number;
  readonly y: number;
}

/** One way out of a step, with where it leaves and where a line would end. */
export interface DrawnWay extends Spot {
  readonly label: string;
  /** Only `Then` needs no words. */
  readonly isNamed: boolean;
  readonly isUnusual: boolean;
  readonly start: FlowPoint;
  readonly to?: string;
  /** The `d` of a path, down to the next step or to a short end. */
  readonly path: string;
  /** Where something can be put in between. */
  readonly middle: FlowPoint;
}

/** A canvas starts at zero, and people may move steps to the left of the first. */
export interface FlowFrame {
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly height: number;
}

const ROOM = 64;
/** How far a way goes that leads nowhere yet. */
const STUB = 36;

/** What there has to be room for, with some more around it. */
export function frameOf({ steps }: Flow): FlowFrame {
  const xs = steps.map(({ x }) => x);
  const ys = steps.map(({ y }) => y);
  const left = Math.min(0, ...xs) - ROOM;
  const top = Math.min(0, ...ys) - ROOM;
  return {
    left,
    top,
    width: Math.max(0, ...xs) + STEP_SIZE.width + ROOM - left,
    height: Math.max(0, ...ys) + STEP_SIZE.height + STUB + ROOM - top,
  };
}

/** Every way out of every step, in the units of its frame. */
export function drawWays(
  flow: Flow,
  { left, top }: FlowFrame = frameOf(flow),
): readonly DrawnWay[] {
  return flow.steps.flatMap((step) => {
    const ports = portsOf(step);
    return ports.map((port, index): DrawnWay => {
      const start = {
        x: step.x - left + (STEP_SIZE.width * (index + 1)) / (ports.length + 1),
        y: step.y - top + STEP_SIZE.height,
      };
      const link = flow.links.find(
        (one) => one.from === step.id && one.port === port.name,
      );
      const target = link && stepOf(flow, link.to);
      const end = target
        ? topOf(target, { left, top })
        : { x: start.x, y: start.y + STUB };
      return {
        from: step.id,
        port: port.name,
        ...wordsOf(port),
        start,
        ...(target ? { to: target.id } : {}),
        path: pathBetween(start, end),
        middle: target
          ? { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 }
          : end,
      };
    });
  });
}

/** Leaves downward and arrives from above, also when the next step is higher up. */
export function pathBetween(start: FlowPoint, end: FlowPoint): string {
  const bend = Math.max(24, Math.abs(end.y - start.y) / 2);
  return [
    `M ${start.x} ${start.y}`,
    `C ${start.x} ${start.y + bend} ${end.x} ${end.y - bend} ${end.x} ${end.y}`,
  ].join(' ');
}

/** The step at a point of the canvas, such as where somebody let go of a line. */
export function stepAt(
  flow: Flow,
  { x, y }: FlowPoint,
  { left, top }: FlowFrame = frameOf(flow),
): FlowStep | undefined {
  return flow.steps.find((step) => {
    const right = x + left - step.x;
    const down = y + top - step.y;
    return (
      right >= 0 &&
      right <= STEP_SIZE.width &&
      down >= 0 &&
      down <= STEP_SIZE.height
    );
  });
}

const topOf = (
  { x, y }: FlowStep,
  { left, top }: Pick<FlowFrame, 'left' | 'top'>,
): FlowPoint => ({ x: x - left + STEP_SIZE.width / 2, y: y - top });

const wordsOf = ({ name, label, isUnusual = false }: FlowPort) => ({
  label,
  isUnusual,
  isNamed: name !== 'next',
});
