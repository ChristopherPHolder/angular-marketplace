import { DateTime, Effect, Ref } from 'effect';
import { nextRuns, readSchedule } from '@marketplace/automation/schedules/util';
import {
  BY_HAND,
  BY_TIME,
  FlowStep,
  stepOf,
} from '@marketplace/automation/workflows/util';
import type { WorkflowRunStep } from '@marketplace/entities/workflow-run/model';
import { Conflict } from '@marketplace/server/http';
import type { Records } from '@marketplace/toolkit/storage';
import { Said, approvalDesk } from './approval-desk';
import {
  KeptWorkflow,
  automationItems,
  flowOf,
  flowOfRun,
  triggerIn,
} from './automation-items';
import { AutomationWorld, Change, rightNow } from './automation-world';
import { makeOneAtATime } from './one-at-a-time';
import { topicOf } from './topics';
import { started, workflowWalk } from './walk-workflow';

export type WorkflowRunner = Effect.Success<
  ReturnType<typeof makeWorkflowRunner>
>;

/**
 * Really runs workflows, for one market. The browser can only try them out.
 *
 * Whatever a workflow does, whoever looks after it has to be allowed to do at
 * that moment. It runs only so often in an hour, and only so many of them can
 * start each other.
 */
export const makeWorkflowRunner = Effect.fnUntraced(function* (
  world: AutomationWorld,
  /** Where it counts how often each workflow started. */
  starts: Records<readonly number[]>,
) {
  const items = automationItems(world);
  const approvals = approvalDesk(world, items);
  const inTurn = yield* makeOneAtATime;
  const { start, walk, afterAnswer, leave, fail } = workflowWalk({
    world,
    items,
    approvals,
    inTurn,
    starts,
  });
  /** Until when the clock has looked after schedules. */
  const lookedUntil = yield* Ref.make(yield* DateTime.nowAsDate);

  /** Where a run is, as it is kept now. */
  const placeOf = Effect.fnUntraced(function* (runId: string) {
    const run = yield* items.run(runId);
    const workflow = yield* items.workflow(run.workflowId);
    const kept = run.steps.at(-1) as WorkflowRunStep;
    const step = kept && stepOf(flowOfRun(workflow, run), kept.stepId);
    return { run, workflow, step, kept };
  });

  /** Goes on with a run that still waits when it is its turn. */
  const goOnIf = Effect.fnUntraced(
    function* (runId: string, portOf: (step: FlowStep) => string | undefined) {
      const { run, workflow, step } = yield* placeOf(runId);
      if (run.status !== 'waiting') return run;
      if (!step) {
        return yield* fail(run, workflow, 'The step it waits in is gone');
      }
      if (step.type === 'approval') {
        return yield* afterAnswer(run, workflow, step);
      }
      const port = portOf(step);
      return port ? yield* leave(run, workflow, step, port) : run;
    },
    (goingOn, runId) => inTurn(runId, goingOn),
  );

  return {
    approvals,

    /** Starts whatever waits for this, and goes on with runs that do. Nobody has to wait for it. */
    hear: Effect.fn('WorkflowRunner.hear')(function* (change: Change) {
      const topic = topicOf(change);
      if (!topic) return;
      const about = { kind: change.kind, item: change.item };
      for (const workflow of yield* items.switchedOn) {
        if (triggerIn(flowOf(workflow))?.uses === topic) {
          yield* start(workflow, { startedBy: topic, about });
        }
      }
      for (const run of yield* items.waiting) {
        if (run.aboutId !== change.item.id) continue;
        yield* goOnIf(run.id, ({ settings }) =>
          settings['for'] === 'topic' && settings['topic'] === topic
            ? 'next'
            : undefined,
        );
      }
    }),

    /** What time brings: schedules, the end of waiting, and answers that never came. */
    look: Effect.fn('WorkflowRunner.look')(function* () {
      const now = yield* DateTime.nowAsDate;
      const since = yield* Ref.getAndSet(lookedUntil, now);
      for (const workflow of yield* items.switchedOn) {
        const trigger = triggerIn(flowOf(workflow));
        if (trigger?.uses !== BY_TIME) continue;
        const [next] = nextRuns(readSchedule(trigger.settings), since);
        // Once, also when several were missed while the server was away.
        if (next && next <= now) {
          yield* start(workflow, { startedBy: BY_TIME });
        }
      }
      for (const { id, resumeAt } of yield* items.waiting) {
        if (!resumeAt || Date.parse(resumeAt) > now.getTime()) continue;
        yield* goOnIf(id, ({ settings }) =>
          settings['for'] === 'topic' ? 'too-late' : 'next',
        );
      }
    }),

    /** Because somebody wants it now. */
    startByHand: Effect.fn('WorkflowRunner.startByHand')(function* (
      workflow: KeptWorkflow,
      personId: string,
    ) {
      const isByHand = triggerIn(flowOf(workflow))?.uses === BY_HAND;
      if (workflow.kind !== 'flow' || workflow.status !== 'on' || !isByHand) {
        return yield* new Conflict({
          message: 'This workflow can’t be started by hand',
        });
      }
      return yield* started(
        start(workflow, { startedBy: BY_HAND, startedById: personId }),
      );
    }),

    /** Says yes or no. Fails when this person wasn't asked. */
    answer: Effect.fn('WorkflowRunner.answer')(
      function* (runId: string, personId: string, said: Said) {
        const { run, workflow, step, kept } = yield* placeOf(runId);
        if (step?.type !== 'approval' || run.status !== 'waiting') {
          return yield* new Conflict({
            message: 'Nobody is asked about this any more',
          });
        }
        const answered = yield* approvals.answer(
          run,
          step,
          kept,
          personId,
          said,
        );
        return yield* afterAnswer(answered, workflow, step);
      },
      (answering, runId) => inTurn(runId, answering),
    ),

    /** Once more from the step that failed. */
    retry: Effect.fn('WorkflowRunner.retry')(
      function* (runId: string) {
        const { run, workflow, step } = yield* placeOf(runId);
        if (run.status !== 'failed') {
          return yield* new Conflict({
            message: 'Only what failed can be tried again',
          });
        }
        const again = yield* items.change(run, {
          status: 'running',
          steps: run.steps.slice(0, -1),
          problem: undefined,
          finishedAt: undefined,
        });
        return yield* walk(again, workflow, step);
      },
      (trying, runId) => inTurn(runId, trying),
    ),

    stop: Effect.fn('WorkflowRunner.stop')(
      function* (runId: string) {
        const run = yield* items.run(runId);
        if (run.status === 'done' || run.status === 'stopped') {
          return yield* new Conflict({ message: 'It is already over' });
        }
        return yield* items.change(run, {
          status: 'stopped',
          resumeAt: undefined,
          finishedAt: yield* rightNow,
        });
      },
      (stopping, runId) => inTurn(runId, stopping),
    ),
  };
});
