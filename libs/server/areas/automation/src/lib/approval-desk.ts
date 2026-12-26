import { DateTime, Effect } from 'effect';
import {
  ApprovalAnswer,
  ApprovalChain,
  ApprovalRequest,
  approvalState,
  canAnswerFor,
} from '@marketplace/automation/approvals/util';
import type { FlowStep } from '@marketplace/automation/workflows/util';
import type { WorkflowRunStep } from '@marketplace/entities/workflow-run/model';
import { Conflict } from '@marketplace/server/http';
import { AutomationItems, KeptRun, flowOfRun } from './automation-items';
import { AutomationWorld, rightNow } from './automation-world';

/** What somebody said when they were asked. */
export type Said = Pick<ApprovalAnswer, 'answer' | 'note'>;

export type ApprovalDesk = ReturnType<typeof approvalDesk>;

/** Asks people, and keeps what they said in the step of the run. */
export function approvalDesk(world: AutomationWorld, items: AutomationItems) {
  const keep = (run: KeptRun, step: FlowStep, more: object) =>
    items.change(run, {
      steps: run.steps.map((one) =>
        one.stepId === step.id
          ? { ...one, output: { ...one.output, ...more } }
          : one,
      ),
    });

  return {
    /** What this person can say yes or no to now, also for somebody they stand in for. */
    waitingFor: Effect.fn('ApprovalDesk.waitingFor')(function* (
      personId: string,
    ) {
      const now = yield* DateTime.nowAsDate;
      const found: KeptRun[] = [];
      for (const run of yield* items.waiting) {
        const workflow = yield* items.workflow(run.workflowId);
        const kept = run.steps.at(-1);
        const step = flowOfRun(workflow, run).steps.find(
          ({ id }) => id === kept?.stepId,
        );
        if (step?.type !== 'approval' || !kept) continue;
        const chain = yield* items.chain(step);
        if (askedFor(chain, run, kept, personId, now)) found.push(run);
      }
      return found;
    }),

    answer: Effect.fn('ApprovalDesk.answer')(function* (
      run: KeptRun,
      step: FlowStep,
      kept: WorkflowRunStep,
      personId: string,
      { answer, note }: Said,
    ) {
      const chain = yield* items.chain(step);
      const now = yield* DateTime.nowAsDate;
      const asked = askedFor(chain, run, kept, personId, now);
      if (!asked) {
        return yield* new Conflict({ message: 'You weren’t asked about this' });
      }
      const said: ApprovalAnswer = {
        ...asked,
        answeredById: personId,
        answer,
        at: yield* rightNow,
        ...(note ? { note } : {}),
      };
      return yield* keep(run, step, { answers: [...answersOf(kept), said] });
    }),

    /** Asks whoever is next, once, and reminds them once. Or says what was decided. */
    goOn: Effect.fn('ApprovalDesk.goOn')(function* (
      run: KeptRun,
      step: FlowStep,
    ) {
      const undecided = (after: KeptRun) => ({
        run: after,
        decided: undefined,
      });
      const kept = run.steps.find(({ stepId }) => stepId === step.id);
      if (!kept) return undecided(run);
      const chain = yield* items.chain(step);
      // A chain that was taken away never means yes.
      if (!chain.levels.length) return { run, decided: 'declined' as const };
      const now = yield* DateTime.nowAsDate;
      const state = approvalState(chain, requestOf(run, kept), now);
      if (state.status !== 'waiting') return { run, decided: state.status };
      const asked = `${state.level?.id}${state.isLate ? ' again' : ''}`;
      if (kept.output?.['asked'] === asked) return undecided(run);
      for (const id of askedNow(chain, state.waitingFor)) {
        yield* world.tell(id, {
          topic: 'approval.requested',
          text: state.isLate
            ? '{name} is still waiting for your answer'
            : '{name} needs your answer',
          values: { name: run.aboutName ?? run.workflowName },
          tone: state.isLate ? 'warning' : 'neutral',
          link: 'automation/approvals/my-approvals',
        });
      }
      const after = yield* keep(run, step, { asked });
      // When it is late already, only an answer helps.
      const resumeAt = state.isLate ? undefined : state.answerBy;
      return undecided(yield* items.change(after, { resumeAt }));
    }),
  };
}

function askedFor(
  chain: ApprovalChain,
  run: KeptRun,
  kept: WorkflowRunStep,
  personId: string,
  now: Date,
): Pick<ApprovalAnswer, 'levelId' | 'personId'> | undefined {
  const request = requestOf(run, kept);
  const state = approvalState(chain, request, now);
  const asked = canAnswerFor(chain, state, personId, request.requestedById);
  return asked && state.level
    ? { levelId: state.level.id, personId: asked }
    : undefined;
}

/** Those who have to answer, and whoever stands in for them. */
function askedNow(
  { standIns }: ApprovalChain,
  waitingFor: readonly string[],
): readonly string[] {
  return [
    ...new Set(waitingFor.flatMap((id) => [id, standIns[id] ?? []].flat())),
  ];
}

const answersOf = ({ output }: WorkflowRunStep) =>
  (output?.['answers'] ?? []) as readonly ApprovalAnswer[];

function requestOf(
  { values, startedById }: KeptRun,
  step: WorkflowRunStep,
): ApprovalRequest {
  const amount = [values['total'], values['amount'], values['price']].find(
    (value) => typeof value === 'number',
  );
  return {
    amount: typeof amount === 'number' ? amount : undefined,
    requestedById: startedById,
    startedAt: step.startedAt,
    answers: answersOf(step),
  };
}
