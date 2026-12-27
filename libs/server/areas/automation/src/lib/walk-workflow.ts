import { Clock, Context, DateTime, Duration, Effect } from 'effect';
import {
  BY_WORKFLOW,
  FlowStep,
  FlowValues,
  hoursToWait,
  readValues,
  stepAfter,
  valuesAbout,
} from '@marketplace/automation/workflows/util';
import { Conflict, Item } from '@marketplace/server/http';
import type { Records } from '@marketplace/toolkit/storage';
import { ApprovalDesk } from './approval-desk';
import {
  About,
  AutomationItems,
  KeptRun,
  KeptWorkflow,
  flowOf,
  flowOfRun,
  triggerIn,
} from './automation-items';
import { AutomationWorld, WorldError, rightNow } from './automation-world';
import { OneAtATime } from './one-at-a-time';
import { runStep } from './run-step';

/** One starts another, which starts a third. More than that is most likely going round in circles. */
export const MOST_IN_A_ROW = 3;
const HOUR = 3_600_000;
export const TOO_OFTEN = 'It ran more often in an hour than it may';

/** How many workflows led to what is happening right now. */
const WorkflowsInARow = Context.Reference<number>(
  'marketplace/server/automation/WorkflowsInARow',
  { defaultValue: () => 0 },
);

export interface StartOptions {
  /** A topic, `schedule`, `by-hand` or `workflow`. */
  readonly startedBy: string;
  readonly startedById?: string;
  readonly about?: About;
  readonly values?: FlowValues;
}

type Walked = Effect.fn.Return<KeptRun, WorldError>;

/** How runs of one market begin, get from step to step, and end. */
export function workflowWalk({
  world,
  items,
  approvals,
  inTurn,
  starts,
}: {
  readonly world: AutomationWorld;
  readonly items: AutomationItems;
  readonly approvals: ApprovalDesk;
  /** For everything about one run, or about the numbers of one workflow. */
  readonly inTurn: OneAtATime;
  /**
   * When each one started within the last hour. Kept: most of them start
   * because of a request, and each request may meet a server that is new.
   */
  readonly starts: Records<readonly number[]>;
}) {
  /** @returns the run, or nothing when it already ran too often within this hour */
  const start = Effect.fn('WorkflowRunner.start')(
    function* (
      workflow: KeptWorkflow,
      { startedBy, startedById, about, values }: StartOptions,
    ): Effect.fn.Return<KeptRun | undefined, WorldError> {
      yield* Effect.annotateCurrentSpan({ workflow: workflow.id, startedBy });
      const depth = yield* WorkflowsInARow;
      const often = yield* countStart(workflow);
      // One of them tells what happened. A flood of them would be the next problem.
      if (often > workflow.limitPerHour + 1) return undefined;
      const problem =
        depth >= MOST_IN_A_ROW
          ? 'Workflows started each other too often'
          : often > workflow.limitPerHour
            ? TOO_OFTEN
            : undefined;
      const now = yield* rightNow;
      const run = (yield* world.items.create('workflow-run', {
        status: problem ? 'stopped' : 'running',
        workflowId: workflow.id,
        version: workflow.version,
        startedBy,
        startedById,
        aboutKind: about?.kind,
        aboutId: about?.item.id,
        aboutName: about && nameOf(about.item),
        values: {
          ...(about && readValues(valuesAbout(about.kind), about.item)),
          ...values,
        },
        isTest: false,
        depth,
        steps: [],
        startedAt: now,
        ...(problem && { problem, finishedAt: now }),
      })) as KeptRun;
      if (problem) {
        yield* tellOwner(workflow, problem);
        return run;
      }
      const first = triggerIn(flowOfRun(workflow, run));
      return yield* inTurn(run.id, walk(run, workflow, first));
    },
    // Nobody would go on with a run that never took its first step.
    Effect.uninterruptible,
  );

  /** From one step to the next, until it is over or has to wait. */
  const walk = Effect.fnUntraced(function* (
    begun: KeptRun,
    workflow: KeptWorkflow,
    first: FlowStep | undefined,
  ): Walked {
    const flow = flowOfRun(workflow, begun);
    const done = new Set(begun.steps.map(({ stepId }) => stepId));
    let run = begun;
    let step = first;
    while (step) {
      // Nothing with a circle is published. This holds as well when that is ever wrong.
      if (done.has(step.id)) {
        return yield* fail(
          run,
          workflow,
          'It came back to a step it already did',
        );
      }
      done.add(step.id);
      const kept = yield* runStep(step, {
        run,
        workflow,
        world,
        items,
        start: (id) => startOther(id, begun),
      }).pipe(
        // Whatever starts because of what it does is counted.
        Effect.provideService(WorkflowsInARow, begun.depth + 1),
      );
      run = yield* items.change(run, {
        steps: [...run.steps, kept],
        values: { ...run.values, ...kept.output },
      });
      if (kept.result === 'failed') {
        return yield* fail(run, workflow, kept.problem ?? '');
      }
      if (kept.result === 'waiting') return yield* wait(run, workflow, step);
      step = kept.port ? stepAfter(flow, step.id, kept.port) : undefined;
    }
    const finishedAt = yield* rightNow;
    const after = yield* items.change(run, { status: 'done', finishedAt });
    yield* countResult(workflow, true);
    return after;
  });

  const wait = Effect.fnUntraced(function* (
    run: KeptRun,
    workflow: KeptWorkflow,
    step: FlowStep,
  ): Walked {
    if (step.type === 'approval') {
      const asking = yield* items.change(run, { status: 'waiting' });
      return yield* afterAnswer(asking, workflow, step);
    }
    const wait = Duration.hours(hoursToWait(step.settings));
    const end = DateTime.addDuration(yield* DateTime.now, wait);
    return yield* items.change(run, {
      status: 'waiting',
      resumeAt: DateTime.formatIso(end),
    });
  });

  /** Asks whoever is next, or goes on once everybody said what they think. */
  const afterAnswer = Effect.fnUntraced(function* (
    run: KeptRun,
    workflow: KeptWorkflow,
    step: FlowStep,
  ): Walked {
    const { run: after, decided } = yield* approvals.goOn(run, step);
    return decided ? yield* leave(after, workflow, step, decided) : after;
  });

  const leave = Effect.fnUntraced(function* (
    run: KeptRun,
    workflow: KeptWorkflow,
    step: FlowStep,
    port: string,
  ): Walked {
    const next = yield* items.change(run, {
      status: 'running',
      resumeAt: undefined,
      steps: run.steps.map((one) =>
        one.stepId === step.id ? { ...one, result: 'done', port } : one,
      ),
    });
    const after = stepAfter(flowOfRun(workflow, run), step.id, port);
    return yield* walk(next, workflow, after);
  });

  const startOther = Effect.fnUntraced(function* (id: string, by: KeptRun) {
    const other = yield* items.workflow(id);
    const canStart = triggerIn(flowOf(other))?.uses === BY_WORKFLOW;
    if (other.status !== 'on' || !canStart) {
      return yield* new Conflict({
        message: 'The other workflow can’t be started',
      });
    }
    const about = yield* items.about(by);
    const run = yield* started(start(other, { startedBy: BY_WORKFLOW, about }));
    return run.id;
  });

  const fail = Effect.fnUntraced(function* (
    run: KeptRun,
    workflow: KeptWorkflow,
    problem: string,
  ) {
    const finishedAt = yield* rightNow;
    const after = yield* items.change(run, {
      status: 'failed',
      problem,
      finishedAt,
    });
    yield* countResult(workflow, false);
    yield* tellOwner(workflow, problem);
    return after;
  });

  const tellOwner = ({ id, ownerId, name }: KeptWorkflow, problem: string) =>
    world.tell(ownerId, {
      topic: 'workflow.failed',
      text: 'The workflow “{name}” needs you: {problem}',
      values: { name, problem },
      tone: 'danger',
      link: `automation/workflows/${id}`,
    });

  /** How it is doing, for lists. */
  const countResult = Effect.fnUntraced(
    function* ({ id }: KeptWorkflow, isGood: boolean) {
      // As it is now: others may have finished since this one started.
      const { runs, successRate } = yield* items.workflow(id);
      const good = (runs * successRate) / 100 + Number(isGood);
      yield* world.items.change('workflow', id, {
        runs: runs + 1,
        successRate: Math.round((good / (runs + 1)) * 1_000) / 10,
        lastRunAt: yield* rightNow,
      });
    },
    (counted, { id }) => inTurn(id, counted),
  );

  const countStart = ({ id }: KeptWorkflow) =>
    Effect.map(Clock.currentTimeMillis, (now) => {
      const recent = (starts.get(id) ?? []).filter((at) => at > now - HOUR);
      starts.set(id, [...recent, now]);
      return recent.length + 1;
    });

  return { start, walk, afterAnswer, leave, fail };
}

/** For whoever asked for it, and has to hear why when nothing came of it. */
export const started = <E, R>(
  start: Effect.Effect<KeptRun | undefined, E, R>,
): Effect.Effect<KeptRun, E | Conflict, R> =>
  Effect.flatMap(
    start,
    (run): Effect.Effect<KeptRun, Conflict> =>
      !run || run.status === 'stopped'
        ? new Conflict({ message: run?.problem ?? TOO_OFTEN })
        : Effect.succeed(run),
  );

/** What people call it, for lists. */
function nameOf(item: Item): string {
  const names = [
    'number',
    'title',
    'name',
    'subject',
    'itemName',
    'listingName',
  ];
  const name = names
    .map((field) => item[field])
    .find((value) => typeof value === 'string');
  return typeof name === 'string' ? name : item.id;
}
