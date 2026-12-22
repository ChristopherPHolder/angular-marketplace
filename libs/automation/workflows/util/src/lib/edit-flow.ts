import {
  Flow,
  FlowLink,
  FlowStep,
  FlowStepType,
  portsOf,
  stepAfter,
  stepsBehind,
} from './flow';

/** The size of a step on the canvas, and the room around it. */
export const STEP_SIZE = { width: 232, height: 88 } as const;
const GAP = { x: 56, y: 72 } as const;

/** Where a step goes: behind one way out of another. */
export interface Spot {
  readonly from: string;
  readonly port: string;
}

/** `s4`, when `s3` was the last one, even if that one is gone. */
export function nextStepId(flow: Flow): string {
  return `s${lastNumber(flow) + 1}`;
}

function lastNumber({ steps, counted = 0 }: Flow): number {
  const numbers = steps.map(({ id }) => Number(/^s(\d+)$/.exec(id)?.[1] ?? 0));
  return Math.max(counted, ...numbers);
}

/**
 * Puts a new step in. Whatever was behind the spot comes after the new step,
 * on its first way out.
 */
export function addStep(
  flow: Flow,
  step: {
    readonly type: FlowStepType;
    readonly uses?: string;
    readonly settings?: FlowStep['settings'];
  },
  spot?: Spot,
): Flow {
  const before = spot && flow.steps.find(({ id }) => id === spot.from);
  const made: FlowStep = {
    settings: {},
    ...step,
    id: nextStepId(flow),
    x: before?.x ?? 0,
    y: before ? before.y + STEP_SIZE.height + GAP.y : 0,
  };
  const steps = [...flow.steps, made];
  const counted = lastNumber(flow) + 1;
  if (!spot || !before) return { ...flow, steps, counted };
  const behind = stepAfter(flow, spot.from, spot.port);
  const [first] = portsOf(made);
  return {
    counted,
    steps,
    links: [
      ...flow.links.filter((link) => !isAt(link, spot)),
      { ...spot, to: made.id },
      ...(behind && first
        ? [{ from: made.id, port: first.name, to: behind.id }]
        : []),
    ],
  };
}

/** Takes a step out. What led to it leads to whatever came first after it. */
export function removeStep(flow: Flow, id: string): Flow {
  const step = flow.steps.find((one) => one.id === id);
  if (!step) return flow;
  const [first] = portsOf(step);
  const behind = first && stepAfter(flow, id, first.name);
  return {
    counted: lastNumber(flow),
    steps: flow.steps.filter((one) => one !== step),
    links: flow.links.flatMap((link) => {
      if (link.from === id) return [];
      if (link.to !== id) return [link];
      return behind ? [{ ...link, to: behind.id }] : [];
    }),
  };
}

/** Changes a step. Links from ways out it no longer has go away with them. */
export function changeStep(
  flow: Flow,
  id: string,
  changes: Partial<Omit<FlowStep, 'id'>>,
): Flow {
  const steps = flow.steps.map((step) =>
    step.id === id ? { ...step, ...changes } : step,
  );
  const step = steps.find((one) => one.id === id);
  const ports = new Set((step ? portsOf(step) : []).map(({ name }) => name));
  return {
    ...flow,
    steps,
    links: flow.links.filter(
      ({ from, port }) => from !== id || ports.has(port),
    ),
  };
}

/** Whether a line can go there: never back to where it came from. */
export function canConnect(flow: Flow, { from, to }: FlowLink): boolean {
  const target = flow.steps.find(({ id }) => id === to);
  return (
    target !== undefined &&
    target.type !== 'trigger' &&
    from !== to &&
    !stepsBehind(flow, to).has(from)
  );
}

/** One way out leads to one step, so a new line takes the place of the old one. */
export function connect(flow: Flow, link: FlowLink): Flow {
  if (!canConnect(flow, link)) return flow;
  return {
    ...flow,
    links: [...flow.links.filter((one) => !isAt(one, link)), link],
  };
}

export function disconnect(flow: Flow, spot: Spot): Flow {
  return { ...flow, links: flow.links.filter((link) => !isAt(link, spot)) };
}

/**
 * Tidies up: every step below all those before it, and the branches next to
 * each other in the order of their ways out.
 */
export function arrange(flow: Flow): Flow {
  const rows = new Map<string, number>();
  const columns = new Map<string, number>();
  let free = 0;
  const place = (
    step: FlowStep,
    row: number,
    path: ReadonlySet<string>,
  ): number => {
    if (path.has(step.id)) return columns.get(step.id) ?? 0;
    rows.set(step.id, Math.max(rows.get(step.id) ?? 0, row));
    const known = columns.get(step.id);
    const onPath = new Set([...path, step.id]);
    const behind = portsOf(step).flatMap(
      ({ name }) => stepAfter(flow, step.id, name) ?? [],
    );
    const places = behind.map((next) => place(next, row + 1, onPath));
    if (known !== undefined) return known;
    // In the middle above what comes after it. The last one of a branch gets a new column.
    const column = places.length
      ? (Math.min(...places) + Math.max(...places)) / 2
      : free++;
    columns.set(step.id, column);
    return column;
  };
  const starts = [...flow.steps].sort(
    (one, other) =>
      Number(other.type === 'trigger') - Number(one.type === 'trigger'),
  );
  for (const step of starts) {
    if (!rows.has(step.id)) place(step, 0, new Set());
  }
  return {
    ...flow,
    steps: flow.steps.map((step) => ({
      ...step,
      x: Math.round((columns.get(step.id) ?? 0) * (STEP_SIZE.width + GAP.x)),
      y: (rows.get(step.id) ?? 0) * (STEP_SIZE.height + GAP.y),
    })),
  };
}

const isAt = (link: FlowLink, { from, port }: Spot) =>
  link.from === from && link.port === port;
