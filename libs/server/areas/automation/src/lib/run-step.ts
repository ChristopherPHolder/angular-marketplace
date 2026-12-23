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
import {
  AutomationItems,
  KeptRun,
  KeptWorkflow,
  flowOfRun,
} from './automation-items';
import { AutomationWorld, Refusal } from './automation-world';
import { ActionRequest, performAction } from './perform-action';

const MOST_ATTEMPTS = 3;

export interface StepContext {
  readonly run: KeptRun;
  readonly workflow: KeptWorkflow;
  readonly world: AutomationWorld;
  readonly items: AutomationItems;
  /** Does it in the name of the workflow, so whatever starts because of it is counted. */
  readonly inTurn: <T>(work: () => Promise<T>) => Promise<T>;
  readonly start: ActionRequest['start'];
}

/** Does one step. What needs a person or time is only `waiting` after that. */
export async function runStep(
  step: FlowStep,
  context: StepContext,
): Promise<WorkflowRunStep> {
  const { run, world, items } = context;
  const values = run.values as FlowValues;
  const now = world.now();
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
      return { ...kept, ...(await act(step, context)) };
    case 'table': {
      const found = decide(await items.table(step), values);
      return found
        ? { ...kept, result: 'done', port: 'next', output: found.answer }
        : { ...kept, result: 'failed', problem: 'No line of the table fits' };
    }
    default:
      return { ...kept, result: 'done', port: wayOut(step, values, now) };
  }
}

type Acted = Pick<WorkflowRunStep, 'milliseconds' | 'attempts' | 'result'> &
  Partial<WorkflowRunStep>;

async function act(step: FlowStep, context: StepContext): Promise<Acted> {
  const { run, workflow } = context;
  const input = filledSettings(step, run.values as FlowValues);
  const started = performance.now();
  for (let attempts = 1; ; attempts++) {
    try {
      const output = await perform(step, input, context);
      const milliseconds = Math.round(performance.now() - started);
      return {
        result: 'done',
        port: 'next',
        milliseconds,
        attempts,
        input,
        output,
      };
    } catch (error) {
      if (attempts < MOST_ATTEMPTS && !isFinal(error)) continue;
      // The words of another system stay on the server.
      const problem = isFinal(error)
        ? error.message
        : 'The other side didn’t answer';
      const milliseconds = Math.round(performance.now() - started);
      const failed = { milliseconds, attempts, input, problem };
      // Somebody thought of this and said what happens then.
      return stepAfter(flowOfRun(workflow, run), step.id, 'failed')
        ? { ...failed, result: 'done', port: 'failed' }
        : { ...failed, result: 'failed' };
    }
  }
}

async function perform(
  { uses = '' }: FlowStep,
  settings: ActionRequest['settings'],
  { run, workflow, world, items, inTurn, start }: StepContext,
): Promise<FlowValues> {
  // Asked every time: people get other jobs, and leave.
  const owner = await world.person(workflow.ownerId);
  const permission = actionOf(uses)?.permission;
  if (!owner || !permission || !owner.permissions?.includes(permission)) {
    throw new Refusal('Whoever looks after this workflow may not do that');
  }
  const about = await items.about(run);
  const by = { ...owner, name: `${workflow.name} (${owner.name})` };
  return inTurn(() =>
    performAction({ name: uses, settings, about, owner, by, start }, world),
  );
}

/** A refusal, or something a source says no to: asking again changes nothing. */
function isFinal(error: unknown): error is Error {
  if (error instanceof Refusal) return true;
  const { status, statusCode = status } = error as {
    readonly status?: number;
    readonly statusCode?: number;
  };
  return error instanceof Error && statusCode !== undefined && statusCode < 500;
}
