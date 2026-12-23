import type { Phrase } from '@marketplace/core/localization/util';
import { validate } from '@marketplace/core/forms/util';
import { operatorsFor, readConditions } from './conditions';
import { BY_TIME, actionOf, triggerOf, valuesOfTrigger } from './flow-catalog';
import {
  Flow,
  FlowStep,
  casesOf,
  portsOf,
  stepAfter,
  stepsBefore,
  stepsBehind,
} from './flow';
import { FlowValue, mentionedIn } from './flow-values';

/** More than anybody can still follow. */
export const MOST_STEPS = 60;

/** Something to correct, or only to know about. */
export interface FlowProblem extends Phrase {
  /** Without one, it is about the whole workflow. */
  readonly stepId?: string;
  /** An error keeps it from being published. */
  readonly level: 'error' | 'hint';
}

/** What else exists, for whoever knows it. Without it, that part isn't checked. */
export interface FlowSurroundings {
  /** The workflow itself, so it can't start itself. */
  readonly id?: string;
  /** What each decision table answers, by its id. */
  readonly tables?: Readonly<Record<string, readonly FlowValue[]>>;
  readonly approvals?: readonly string[];
  readonly workflows?: readonly string[];
}

/** Everything that is wrong with it, step by step. The server asks again before it publishes. */
export function checkFlow(
  flow: Flow,
  around: FlowSurroundings = {},
): readonly FlowProblem[] {
  const triggers = flow.steps.filter(({ type }) => type === 'trigger');
  const problems: FlowProblem[] = [];
  if (!triggers.length) problems.push(error('Say what it starts with'));
  if (triggers.length > 1) {
    problems.push(error('It can only start with one thing', triggers[1]));
  }
  if (flow.steps.length > MOST_STEPS) {
    problems.push(
      error('It can have {count} steps at most', undefined, {
        count: MOST_STEPS,
      }),
    );
  }
  if (triggers.length && flow.steps.length === 1) {
    problems.push(error('It doesn’t do anything yet'));
  }
  const [start] = triggers;
  const reached = start ? stepsBehind(flow, start.id) : new Set<string>();
  for (const step of flow.steps) {
    problems.push(...checkStep(step, flow, around));
    if (start && step.type !== 'trigger' && !reached.has(step.id)) {
      problems.push(error('Nothing leads here', step));
    }
    if (stepsBehind(flow, step.id).has(step.id)) {
      problems.push(error('This leads back to itself', step));
    }
  }
  return problems;
}

/** Whether it can be published. */
export function isFlowReady(problems: readonly FlowProblem[]): boolean {
  return !problems.some(({ level }) => level === 'error');
}

/**
 * What a step can ask about and mention: what the trigger knows, and what the
 * steps on the way there gave.
 */
export function valuesAt(
  flow: Flow,
  stepId: string,
  { tables = {} }: FlowSurroundings = {},
): readonly FlowValue[] {
  const before = stepsBefore(flow, stepId);
  const known = flow.steps
    .filter(({ id }) => before.has(id))
    .flatMap(({ type, uses, settings }) => {
      if (type === 'trigger') return valuesOfTrigger(uses);
      if (type === 'action') return actionOf(uses)?.gives ?? [];
      return type === 'table'
        ? (tables[String(settings['tableId'])] ?? [])
        : [];
    });
  return [...new Map(known.map((one) => [one.name, one])).values()];
}

function checkStep(
  step: FlowStep,
  flow: Flow,
  around: FlowSurroundings,
): readonly FlowProblem[] {
  return [
    ...checkSettings(step, flow, around),
    ...checkMentions(step, flow, around),
    ...checkWaysOut(step, flow),
  ];
}

function checkSettings(
  step: FlowStep,
  flow: Flow,
  around: FlowSurroundings,
): readonly FlowProblem[] {
  const { type, settings } = step;
  switch (type) {
    case 'trigger':
      return checkTrigger(step);
    case 'action':
      return checkAction(step, flow, around);
    case 'condition':
      return checkConditions(step, valuesAt(flow, step.id, around));
    case 'branch': {
      const known = valuesAt(flow, step.id, around);
      if (!known.some(({ name }) => name === settings['field'])) {
        return [error('Choose what to tell apart', step)];
      }
      return casesOf(settings).length
        ? []
        : [error('Add at least one way to go', step)];
    }
    case 'wait':
      return checkWait(step);
    case 'table':
      return exists(
        settings['tableId'],
        around.tables && Object.keys(around.tables),
      )
        ? []
        : [error('Choose a decision table', step)];
    case 'approval':
      return exists(settings['chainId'], around.approvals)
        ? []
        : [error('Choose who has to approve it', step)];
    case 'end':
      return [];
  }
}

function checkTrigger(step: FlowStep): readonly FlowProblem[] {
  if (!triggerOf(step.uses)) return [error('Choose what it starts with', step)];
  return step.uses === BY_TIME && !step.settings['every']
    ? [error('Say when it starts', step)]
    : [];
}

function checkAction(
  step: FlowStep,
  flow: Flow,
  around: FlowSurroundings,
): readonly FlowProblem[] {
  const action = actionOf(step.uses);
  if (!action) return [error('Choose what to do', step)];
  const start = flow.steps.find(({ type }) => type === 'trigger');
  const about = triggerOf(start?.uses)?.about;
  const { fields } = action;
  const problems = validate({ fields }, step.settings).map(
    ({ field, kind, text, values }) =>
      kind === 'required'
        ? error('Fill in “{name}”', step, {
            name: fields.find(({ name }) => name === field)?.label ?? field,
          })
        : error(text, step, values),
  );
  if (action.for && !(about && action.for.includes(about))) {
    problems.push(error('This doesn’t fit what the workflow is about', step));
  }
  const other = step.settings['workflowId'];
  if (action.name === 'workflow.start' && other) {
    if (other === around.id)
      problems.push(error('It can’t start itself', step));
    else if (!exists(other, around.workflows)) {
      problems.push(error('This workflow doesn’t exist any more', step));
    }
  }
  const caused = action.causes?.(step.settings);
  if (caused && caused === start?.uses) {
    problems.push(
      hint(
        'This can start the workflow again. It stops after a few rounds',
        step,
      ),
    );
  }
  return problems;
}

function checkConditions(
  step: FlowStep,
  known: readonly FlowValue[],
): readonly FlowProblem[] {
  const { rules } = readConditions(step.settings);
  if (!rules.length) return [error('Say what has to be true', step)];
  return rules.flatMap(({ field, is, value }) => {
    const about = known.find(({ name }) => name === field);
    if (!about) {
      return [error('Nobody knows “{name}” here', step, { name: field })];
    }
    const operator = operatorsFor(about.type).find((one) => one.value === is);
    if (!operator) {
      return [
        error('“{name}” can’t be compared like this', step, {
          name: about.label,
        }),
      ];
    }
    return !operator.isAlone && (value === undefined || value === '')
      ? [
          error('Say what to compare “{name}” with', step, {
            name: about.label,
          }),
        ]
      : [];
  });
}

function checkWait(step: FlowStep): readonly FlowProblem[] {
  const { settings } = step;
  const problems: FlowProblem[] = [];
  if (settings['for'] === 'topic' && !triggerOf(String(settings['topic']))) {
    problems.push(error('Choose what to wait for', step));
  }
  const hours = hoursToWait(settings);
  if (!(hours > 0)) problems.push(error('Say how long to wait', step));
  else if (hours > 24 * 90) {
    problems.push(error('Nothing waits for longer than 90 days', step));
  }
  return problems;
}

/** How long a waiting step waits at most. */
export function hoursToWait({ amount, unit }: FlowStep['settings']): number {
  const each = { minutes: 1 / 60, hours: 1, days: 24 }[String(unit)] ?? 0;
  return (Number(amount) || 0) * each;
}

/** A text that mentions something unknown would arrive with a hole in it. */
function checkMentions(
  step: FlowStep,
  flow: Flow,
  around: FlowSurroundings,
): readonly FlowProblem[] {
  if (step.type !== 'action') return [];
  const known = new Set(
    valuesAt(flow, step.id, around).map(({ name }) => name),
  );
  const unknown = Object.values(step.settings)
    .filter((value) => typeof value === 'string')
    .flatMap(mentionedIn)
    .filter((name) => !known.has(name));
  return [...new Set(unknown)].map((name) =>
    error('Nobody knows “{name}” here', step, { name }),
  );
}

function checkWaysOut(step: FlowStep, flow: Flow): readonly FlowProblem[] {
  const links = flow.links.filter(({ from }) => from === step.id);
  const ports = portsOf(step);
  if (new Set(links.map(({ port }) => port)).size < links.length) {
    return [error('One way out leads to two steps', step)];
  }
  // One way that ends is normal, all of them ending isn't, unless it already did something.
  const isOpen = ports.filter(
    ({ name, isUnusual }) => !isUnusual && !stepAfter(flow, step.id, name),
  );
  return ports.length > 1 && step.type !== 'action'
    ? isOpen.map(({ label }) =>
        hint('Nothing happens after “{way}”', step, { way: label }),
      )
    : [];
}

/** Without knowing what there is, any choice will do. */
function exists(chosen: unknown, all: readonly string[] | undefined): boolean {
  return (
    typeof chosen === 'string' &&
    chosen !== '' &&
    (!all || all.includes(chosen))
  );
}

const problem =
  (level: FlowProblem['level']) =>
  (
    text: string,
    step?: FlowStep,
    values?: FlowProblem['values'],
  ): FlowProblem => ({
    level,
    text,
    ...(step ? { stepId: step.id } : {}),
    ...(values && Object.keys(values).length ? { values } : {}),
  });
const error = problem('error');
const hint = problem('hint');
