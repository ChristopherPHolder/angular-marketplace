import { Flow, FlowStep, stepOf } from './flow';

/** What is different about a step in another version. */
export interface FlowChange {
  readonly step: FlowStep;
  readonly kind: 'added' | 'removed' | 'changed' | 'moved';
  /** The settings that changed, by name. Only for `changed`. */
  readonly settings?: readonly {
    readonly name: string;
    readonly before: unknown;
    readonly after: unknown;
  }[];
}

/**
 * What changed between two versions, in the order of the newer one. Where a
 * step lies on the canvas makes no difference; where it leads to does.
 */
export function compareFlows(before: Flow, after: Flow): readonly FlowChange[] {
  const changes = after.steps.flatMap((step): readonly FlowChange[] => {
    const known = stepOf(before, step.id);
    if (!known) return [{ step, kind: 'added' }];
    const settings = changedSettings(known, step);
    if (
      settings.length ||
      known.name !== step.name ||
      known.uses !== step.uses
    ) {
      return [{ step, kind: 'changed', settings }];
    }
    return waysOf(before, step.id) === waysOf(after, step.id)
      ? []
      : [{ step, kind: 'moved' }];
  });
  const gone = before.steps
    .filter(({ id }) => !stepOf(after, id))
    .map((step): FlowChange => ({ step, kind: 'removed' }));
  return [...changes, ...gone];
}

function changedSettings(before: FlowStep, after: FlowStep) {
  const names = new Set([
    ...Object.keys(before.settings),
    ...Object.keys(after.settings),
  ]);
  return [...names]
    .map((name) => ({
      name,
      before: before.settings[name],
      after: after.settings[name],
    }))
    .filter((one) => JSON.stringify(one.before) !== JSON.stringify(one.after));
}

const waysOf = ({ links }: Flow, id: string) =>
  links
    .filter(({ from }) => from === id)
    .map(({ port, to }) => `${port}>${to}`)
    .sort()
    .join();
