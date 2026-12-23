import {
  ApprovalAnswer,
  ApprovalChain,
  ApprovalRequest,
  approvalState,
  canAnswerFor,
} from '@marketplace/automation/approvals/util';
import type { FlowStep } from '@marketplace/automation/workflows/util';
import type { WorkflowRunStep } from '@marketplace/entities/workflow-run/model';
import { AutomationItems, KeptRun, flowOfRun } from './automation-items';
import { AutomationWorld, Refusal } from './automation-world';

/** Asks people, and keeps what they said in the step of the run. */
export class ApprovalDesk {
  constructor(
    private readonly world: AutomationWorld,
    private readonly items: AutomationItems,
  ) {}

  /** What this person can say yes or no to now, also for somebody they stand in for. */
  async waitingFor(personId: string): Promise<readonly KeptRun[]> {
    const found: KeptRun[] = [];
    for (const run of await this.items.waiting()) {
      const workflow = await this.items.workflow(run.workflowId);
      const kept = run.steps.at(-1);
      const step = flowOfRun(workflow, run).steps.find(
        ({ id }) => id === kept?.stepId,
      );
      if (step?.type !== 'approval' || !kept) continue;
      if (this.askedFor(await this.items.chain(step), run, kept, personId)) {
        found.push(run);
      }
    }
    return found;
  }

  async answer(
    run: KeptRun,
    step: FlowStep,
    kept: WorkflowRunStep,
    personId: string,
    { answer, note }: Pick<ApprovalAnswer, 'answer' | 'note'>,
  ): Promise<KeptRun> {
    const chain = await this.items.chain(step);
    const asked = this.askedFor(chain, run, kept, personId);
    if (!asked) throw new Refusal('You weren’t asked about this');
    const said: ApprovalAnswer = {
      ...asked,
      answeredById: personId,
      answer,
      at: this.world.now().toISOString(),
      ...(note ? { note } : {}),
    };
    return this.keep(run, step, { answers: [...answersOf(kept), said] });
  }

  /** Asks whoever is next, once, and reminds them once. Or says what was decided. */
  async goOn(
    run: KeptRun,
    step: FlowStep,
  ): Promise<{
    readonly run: KeptRun;
    readonly decided?: 'approved' | 'declined';
  }> {
    const kept = run.steps.find(({ stepId }) => stepId === step.id);
    if (!kept) return { run };
    const chain = await this.items.chain(step);
    // A chain that was taken away never means yes.
    if (!chain.levels.length) return { run, decided: 'declined' };
    const state = approvalState(chain, requestOf(run, kept), this.world.now());
    if (state.status !== 'waiting') return { run, decided: state.status };
    const asked = `${state.level?.id}${state.isLate ? ' again' : ''}`;
    if (kept.output?.['asked'] === asked) return { run };
    for (const id of askedNow(chain, state.waitingFor)) {
      await this.world.tell(id, {
        topic: 'approval.requested',
        text: state.isLate
          ? '{name} is still waiting for your answer'
          : '{name} needs your answer',
        values: { name: run.aboutName ?? run.workflowName },
        tone: state.isLate ? 'warning' : 'neutral',
      });
    }
    const after = await this.keep(run, step, { asked });
    // When it is late already, only an answer helps.
    const resumeAt = state.isLate ? undefined : state.answerBy;
    return { run: await this.items.change(after, { resumeAt }) };
  }

  private askedFor(
    chain: ApprovalChain,
    run: KeptRun,
    kept: WorkflowRunStep,
    personId: string,
  ): Pick<ApprovalAnswer, 'levelId' | 'personId'> | undefined {
    const request = requestOf(run, kept);
    const state = approvalState(chain, request, this.world.now());
    const asked = canAnswerFor(chain, state, personId, request.requestedById);
    return asked && state.level
      ? { levelId: state.level.id, personId: asked }
      : undefined;
  }

  private keep(run: KeptRun, step: FlowStep, more: object): Promise<KeptRun> {
    return this.items.change(run, {
      steps: run.steps.map((one) =>
        one.stepId === step.id
          ? { ...one, output: { ...one.output, ...more } }
          : one,
      ),
    });
  }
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
