import { Cause, DateTime, Duration, Effect, Result } from 'effect';
import { decide } from '@marketplace/automation/decision-tables/util';
import {
  FlowStep,
  FlowValues,
  actionOf,
  filledSettings,
  stepAfter,
  stepTitle,
  wayOut,
} from '@marketplace/automation/workflows/util';
import type { WorkflowRunStep } from '@marketplace/entities/workflow-run/model';
import { Conflict } from '@marketplace/server/http';
import {
  AutomationItems,
  KeptRun,
  KeptWorkflow,
  flowOfRun,
} from './automation-items';
import { AutomationWorld, WorldError } from './automation-world';
import { ActionRequest, performAction } from './perform-action';

const MOST_ATTEMPTS = 3;

export interface StepContext {
  readonly run: KeptRun;
  readonly workflow: KeptWorkflow;
  readonly world: AutomationWorld;
  readonly items: AutomationItems;
  readonly start: ActionRequest['start'];
}

/** Does one step. What needs a person or time is only `waiting` after that. */
export const runStep = Effect.fn('runStep')(function* (
  step: FlowStep,
  context: StepContext,
): Effect.fn.Return<WorkflowRunStep> {
  yield* Effect.annotateCurrentSpan({ type: step.type, uses: step.uses });
  const values = context.run.values as FlowValues;
  const now = yield* DateTime.nowAsDate;
  const kept = {
    stepId: step.id,
    name: stepTitle(step),
    type: step.type,
    startedAt: now.toISOString(),
    milliseconds: 0,
    attempts: 1,
  };
  switch (step.type) {
    case 'end':
      return { ...kept, result: 'done' };
    case 'wait':
    case 'approval':
      return { ...kept, result: 'waiting' };
    case 'action':
      return { ...kept, ...(yield* act(step, context)) };
    case 'table': {
      const found = decide(yield* context.items.table(step), values);
      return found
        ? { ...kept, result: 'done', port: 'next', output: found.answer }
        : { ...kept, result: 'failed', problem: 'No line of the table fits' };
    }
    default:
      return { ...kept, result: 'done', port: wayOut(step, values, now) };
  }
});

type Acted = Pick<WorkflowRunStep, 'milliseconds' | 'attempts' | 'result'> &
  Partial<WorkflowRunStep>;

const act = Effect.fnUntraced(function* (
  step: FlowStep,
  context: StepContext,
): Effect.fn.Return<Acted> {
  const { run, workflow } = context;
  const input = filledSettings(step, run.values as FlowValues);
  let attempts = 0;
  const [took, outcome] = yield* Effect.suspend(() => {
    attempts++;
    return perform(step, input, context);
  }).pipe(
    // Whatever goes wrong in there, also what nobody thought of.
    Effect.sandbox,
    Effect.retry({
      times: MOST_ATTEMPTS - 1,
      while: (cause) => finalWords(cause) === undefined,
    }),
    Effect.result,
    Effect.timed,
  );
  const milliseconds = Math.round(Duration.toMillis(took));
  const done = { milliseconds, attempts, input };
  if (Result.isSuccess(outcome)) {
    return { ...done, result: 'done', port: 'next', output: outcome.success };
  }
  // The words of another system stay on the server.
  const problem = finalWords(outcome.failure) ?? 'The other side didn’t answer';
  // Somebody thought of this and said what happens then.
  return stepAfter(flowOfRun(workflow, run), step.id, 'failed')
    ? { ...done, problem, result: 'done', port: 'failed' }
    : { ...done, problem, result: 'failed' };
});

const perform = Effect.fnUntraced(function* (
  { uses = '' }: FlowStep,
  settings: ActionRequest['settings'],
  { run, workflow, world, items, start }: StepContext,
) {
  // Asked every time: people get other jobs, and leave.
  const owner = yield* world.person(workflow.ownerId);
  const permission = actionOf(uses)?.permission;
  if (!owner || !permission || !owner.permissions?.includes(permission)) {
    return yield* new Conflict({
      message: 'Whoever looks after this workflow may not do that',
    });
  }
  const about = yield* items.about(run);
  const by = { ...owner, name: `${workflow.name} (${owner.name})` };
  return yield* performAction(
    { name: uses, settings, about, owner, by, start },
    world,
  );
});

/** What a source or we said no with: asking again changes nothing. */
function finalWords(cause: Cause.Cause<WorldError>): string | undefined {
  const found = Cause.findError(cause);
  if (Result.isFailure(found)) return undefined;
  const { _tag, message } = found.success;
  return _tag === 'SourceUnavailable' || _tag === 'Unavailable'
    ? undefined
    : message;
}
