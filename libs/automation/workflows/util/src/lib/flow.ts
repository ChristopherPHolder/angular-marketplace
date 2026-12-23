/** What a step does. Everything else about it is in its settings. */
export type FlowStepType =
  | 'trigger'
  | 'condition'
  | 'branch'
  | 'wait'
  | 'table'
  | 'approval'
  | 'action'
  | 'end';

export interface FlowStep {
  readonly id: string;
  readonly type: FlowStepType;
  /** Which one: a topic for a trigger, the name of an action. */
  readonly uses?: string;
  /** What somebody calls it. Without one, it says what it does. */
  readonly name?: string;
  readonly settings: Readonly<Record<string, unknown>>;
  /** Where it is on the canvas. */
  readonly x: number;
  readonly y: number;
}

/** From one way out of a step to the next step. */
export interface FlowLink {
  readonly from: string;
  readonly port: string;
  readonly to: string;
}

/** What a workflow does, as it is kept in its `definition`. */
export interface Flow {
  readonly steps: readonly FlowStep[];
  readonly links: readonly FlowLink[];
  /**
   * How many steps there ever were. The id of one that was removed isn't used
   * again: an old run would show another step under it.
   */
  readonly counted?: number;
}

/** One way out of a step. */
export interface FlowPort {
  readonly name: string;
  readonly label: string;
  /** Without a step behind it, something would go wrong unnoticed. */
  readonly isUnusual?: boolean;
}

export const EMPTY_FLOW: Flow = { steps: [], links: [] };

const TYPES: readonly string[] = [
  'trigger',
  'condition',
  'branch',
  'wait',
  'table',
  'approval',
  'action',
  'end',
] satisfies readonly FlowStepType[];

const NEXT: FlowPort = { name: 'next', label: 'Then' };

/** Every way out, in the order they are drawn. */
export function portsOf({ type, settings }: FlowStep): readonly FlowPort[] {
  switch (type) {
    case 'condition':
      return [
        { name: 'yes', label: 'Yes' },
        { name: 'no', label: 'No' },
      ];
    case 'branch':
      return [
        ...casesOf(settings).map((name) => ({ name, label: name })),
        { name: 'other', label: 'Everything else' },
      ];
    case 'approval':
      return [
        { name: 'approved', label: 'Approved' },
        { name: 'declined', label: 'Declined' },
      ];
    case 'wait':
      return settings['for'] === 'topic'
        ? [NEXT, { name: 'too-late', label: 'Too late' }]
        : [NEXT];
    case 'action':
      return [NEXT, { name: 'failed', label: 'If it fails', isUnusual: true }];
    case 'end':
      return [];
    default:
      return [NEXT];
  }
}

/** What a branch tells apart, each once. `other` is always there. */
export function casesOf(settings: FlowStep['settings']): readonly string[] {
  const { cases } = settings;
  if (!Array.isArray(cases)) return [];
  const texts = cases.filter(
    (one): one is string => typeof one === 'string' && one !== 'other',
  );
  return [...new Set(texts.filter(Boolean))];
}

export function stepOf(flow: Flow, id: string): FlowStep | undefined {
  return flow.steps.find((step) => step.id === id);
}

/** The step behind a way out, if there is one. */
export function stepAfter(
  flow: Flow,
  from: string,
  port: string,
): FlowStep | undefined {
  const link = flow.links.find((one) => one.from === from && one.port === port);
  return link && stepOf(flow, link.to);
}

/** Everything that can still happen once this step was reached, without the step. */
export function stepsBehind(flow: Flow, id: string): ReadonlySet<string> {
  return follow(
    flow,
    id,
    ({ from }) => from,
    ({ to }) => to,
  );
}

/** Everything that may have happened before this step. */
export function stepsBefore(flow: Flow, id: string): ReadonlySet<string> {
  return follow(
    flow,
    id,
    ({ to }) => to,
    ({ from }) => from,
  );
}

function follow(
  { links }: Flow,
  start: string,
  here: (link: FlowLink) => string,
  there: (link: FlowLink) => string,
): ReadonlySet<string> {
  const found = new Set<string>();
  const left = [start];
  for (let id = left.pop(); id !== undefined; id = left.pop()) {
    for (const link of links) {
      if (here(link) !== id || found.has(there(link))) continue;
      found.add(there(link));
      left.push(there(link));
    }
  }
  return found;
}

/**
 * Reads the `definition` of a workflow. What makes no sense is left out, so an
 * editor always opens: `checkFlow()` says what is missing then.
 */
export function readFlow(definition: unknown): Flow {
  const { steps, links, counted } = recordOf(definition);
  const known = listOf(steps).flatMap((one) => readStep(one) ?? []);
  const ids = new Set(known.map(({ id }) => id));
  return {
    ...(typeof counted === 'number' ? { counted } : {}),
    steps: known.filter(
      ({ id }, index) => known.findIndex((one) => one.id === id) === index,
    ),
    links: listOf(links).flatMap((one) => {
      const { from, port, to } = recordOf(one);
      return isText(from) &&
        isText(port) &&
        isText(to) &&
        ids.has(from) &&
        ids.has(to)
        ? [{ from, port, to }]
        : [];
    }),
  };
}

function readStep(value: unknown): FlowStep | undefined {
  const { id, type, uses, name, settings, x, y } = recordOf(value);
  if (!isText(id) || !isType(type)) return undefined;
  return {
    id,
    type,
    ...(isText(uses) ? { uses } : {}),
    ...(isText(name) ? { name } : {}),
    settings: recordOf(settings),
    x: numberOf(x),
    y: numberOf(y),
  };
}

const isType = (value: unknown): value is FlowStepType =>
  TYPES.includes(value as string);
const isText = (value: unknown): value is string =>
  typeof value === 'string' && value !== '';
const numberOf = (value: unknown) =>
  typeof value === 'number' && Number.isFinite(value) ? value : 0;
const listOf = (value: unknown): readonly unknown[] =>
  Array.isArray(value) ? value : [];
const recordOf = (value: unknown): Readonly<Record<string, unknown>> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
