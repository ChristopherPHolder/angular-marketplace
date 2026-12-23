import type {
  WorkflowRun,
  WorkflowRunStep,
} from '@marketplace/entities/workflow-run/model';
import type { Chance, WorldWorkflow } from '@marketplace/sources/made-up/world';
import { STEP_NAMES } from './step-names';
import type { Known } from './what-happened';

interface FlowStep {
  readonly id: string;
  readonly name?: string;
  readonly type: string;
  readonly uses?: string;
  readonly settings: Readonly<Record<string, unknown>>;
}
interface Flow {
  readonly steps: readonly FlowStep[];
  readonly links: readonly {
    readonly from: string;
    readonly port: string;
    readonly to: string;
  }[];
}
interface Rule {
  readonly field: string;
  readonly is: string;
  readonly value?: unknown;
}

const HOUR = 3_600_000;
const GIVES: Readonly<Record<string, Known>> = {
  'task.start': { task: 'demo:12' },
  'promotion.create': { voucher: 'THANKS-4F2A' },
  'case.open': { case: 'demo:7' },
};

/** What a run knows, and how far it got until now. Only for the first day: later ones really run. */
export function walk(
  { definition }: Pick<WorldWorkflow, 'definition'>,
  start: Known,
  startedAt: Date,
  now: Date,
  chance: Chance,
): Pick<
  WorkflowRun,
  'steps' | 'values' | 'status' | 'finishedAt' | 'resumeAt' | 'problem'
> {
  const { steps, links } = definition as unknown as Flow;
  const done: WorkflowRunStep[] = [];
  let values = start;
  let time = startedAt.getTime();
  let step: FlowStep | undefined = steps[0];
  const at = () => new Date(time).toISOString();
  while (step) {
    const { id, name, type, uses, settings }: FlowStep = step;
    const milliseconds =
      type === 'action' ? chance.between(60, 900) : chance.between(2, 12);
    const attempts = type === 'action' && chance.happens(0.06) ? 2 : 1;
    const base = {
      stepId: id,
      name: name ?? (uses && STEP_NAMES[uses]) ?? STEP_NAMES[type] ?? type,
      type,
      startedAt: at(),
      milliseconds,
      attempts,
    };
    if (type === 'action') {
      const input = Object.fromEntries(
        Object.entries(settings).map(([name, value]) => [
          name,
          filled(value, values),
        ]),
      );
      if (chance.happens(0.04)) {
        const problem = 'The other side didn’t answer in time';
        done.push({ ...base, attempts: 3, result: 'failed', input, problem });
        return {
          steps: done,
          values,
          status: 'failed',
          finishedAt: at(),
          problem,
        };
      }
      const output = GIVES[uses ?? ''];
      done.push({ ...base, result: 'done', port: 'next', input, output });
      values = { ...values, ...output };
    } else if (type === 'wait' || type === 'approval') {
      const hours =
        type === 'wait'
          ? Number(settings['amount']) * (settings['unit'] === 'days' ? 24 : 1)
          : chance.between(1, 40);
      const until = time + hours * HOUR;
      if (until > now.getTime()) {
        done.push({ ...base, result: 'waiting' });
        // Nobody knows when a person answers.
        return {
          steps: done,
          values,
          status: 'waiting',
          ...(type === 'wait' && { resumeAt: new Date(until).toISOString() }),
        };
      }
      const port =
        type === 'wait'
          ? 'next'
          : chance.happens(0.85)
            ? 'approved'
            : 'declined';
      done.push({ ...base, result: 'done', port });
      time = until;
    } else {
      const output = type === 'table' ? { way: wayBack(values) } : undefined;
      values = { ...values, ...output };
      done.push({
        ...base,
        result: 'done',
        port: type === 'end' ? undefined : portOf(step, values),
        output,
      });
    }
    const { port } = done[done.length - 1];
    const next: string | undefined = links.find(
      (link) => link.from === id && link.port === port,
    )?.to;
    time += milliseconds;
    step = steps.find((one) => one.id === next);
  }
  return { steps: done, values, status: 'done', finishedAt: at() };
}

/** What a step that only thinks answers. */
function portOf({ type, settings }: FlowStep, values: Known): string {
  if (type === 'condition') {
    return (settings['rules'] as readonly Rule[]).every((rule) =>
      isMet(rule, values),
    )
      ? 'yes'
      : 'no';
  }
  if (type === 'branch') {
    const value = String(values[String(settings['field'])]);
    return (settings['cases'] as readonly string[]).includes(value)
      ? value
      : 'other';
  }
  return 'next';
}

/** The comparisons the first workflows use. */
function isMet({ field, is, value }: Rule, values: Known): boolean {
  const known = values[field];
  switch (is) {
    case 'more':
      return Number(known) > Number(value);
    case 'less':
      return Number(known) < Number(value);
    case 'yes':
      return known === true;
    default:
      return known === value;
  }
}

/** The answer of the table “What happens to a return”. */
function wayBack({ amount, reason }: Known): string {
  if (reason === 'not-arrived') return 'ask';
  if (Number(amount) <= 25) return 'pay-back';
  return Number(amount) <= 500 || reason === 'changed-mind'
    ? 'send-back'
    : 'ask';
}

const filled = (value: unknown, values: Known) =>
  typeof value === 'string'
    ? value.replace(/\{(\w+)\}/g, (whole, name: string) =>
        String(values[name] ?? whole),
      )
    : value;
