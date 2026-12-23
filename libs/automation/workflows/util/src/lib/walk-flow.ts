import { areMet, readConditions } from './conditions';
import { actionOf } from './flow-catalog';
import { hoursToWait } from './check-flow';
import { Flow, FlowStep, casesOf, stepAfter } from './flow';
import { FlowValues, exampleValues, fillIn } from './flow-values';

/** What a decision table answers. Tables have rules of their own, so whoever walks brings them along. */
export type Decide = (
  tableId: string,
  values: FlowValues,
) => FlowValues | undefined;

/** Which way a step goes when it only has to think. Nothing, when it has to do or wait for something. */
export function wayOut(
  { type, settings }: FlowStep,
  values: FlowValues,
  now?: Date,
): string | undefined {
  switch (type) {
    case 'trigger':
      return 'next';
    case 'condition':
      return areMet(readConditions(settings), values, now) ? 'yes' : 'no';
    case 'branch': {
      const value = String(values[String(settings['field'])] ?? '');
      return casesOf(settings).includes(value) ? value : 'other';
    }
    default:
      return undefined;
  }
}

/** The settings of an action with everything filled in, as it is really done. */
export function filledSettings(
  { settings }: FlowStep,
  values: FlowValues,
): Readonly<Record<string, unknown>> {
  return Object.fromEntries(
    Object.entries(settings).map(([name, value]) => [
      name,
      typeof value === 'string' ? fillIn(value, values) : value,
    ]),
  );
}

/** One step of trying it out. */
export interface TriedStep {
  readonly step: FlowStep;
  readonly result: 'done' | 'waited' | 'stopped';
  readonly port?: string;
  /** What the step would really do or say. */
  readonly input?: Readonly<Record<string, unknown>>;
  /** What is known because of it. */
  readonly output?: FlowValues;
  /** How long it would wait at most. */
  readonly hours?: number;
}

export interface TryOptions {
  /** What somebody decides on the way, by the id of the step: `{ s3: 'declined' }`. */
  readonly answers?: Readonly<Record<string, string>>;
  readonly decide?: Decide;
  readonly now?: Date;
}

/**
 * Goes through a workflow with example values and does nothing. Whatever needs
 * a person or time goes the usual way, unless `answers` says otherwise.
 */
export function tryFlow(
  flow: Flow,
  start: FlowValues,
  { answers = {}, decide, now }: TryOptions = {},
): readonly TriedStep[] {
  const tried: TriedStep[] = [];
  const seen = new Set<string>();
  let values = start;
  let step = flow.steps.find(({ type }) => type === 'trigger');
  while (step && !seen.has(step.id)) {
    seen.add(step.id);
    const one = tryStep(step, values, { answers, decide, now });
    tried.push(one);
    values = { ...values, ...one.output };
    step = one.port ? stepAfter(flow, step.id, one.port) : undefined;
  }
  return tried;
}

function tryStep(
  step: FlowStep,
  values: FlowValues,
  { answers = {}, decide, now }: TryOptions,
): TriedStep {
  const { id, type, uses, settings } = step;
  switch (type) {
    case 'end':
      return { step, result: 'done' };
    case 'action': {
      const port = answers[id] ?? 'next';
      return {
        step,
        port,
        result: 'done',
        input: filledSettings(step, values),
        output:
          port === 'next' ? exampleValues(actionOf(uses)?.gives ?? []) : {},
      };
    }
    case 'table': {
      const output = decide?.(String(settings['tableId']), values);
      return output
        ? { step, result: 'done', port: 'next', output }
        : { step, result: 'stopped' };
    }
    case 'wait':
      return {
        step,
        result: 'waited',
        port: answers[id] ?? 'next',
        hours: hoursToWait(settings),
      };
    case 'approval':
      return { step, result: 'waited', port: answers[id] ?? 'approved' };
    default:
      return { step, result: 'done', port: wayOut(step, values, now) };
  }
}
