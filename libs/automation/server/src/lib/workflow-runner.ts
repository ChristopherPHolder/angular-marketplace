import { AsyncLocalStorage } from 'node:async_hooks';
import { nextRuns, readSchedule } from '@marketplace/automation/schedules/util';
import {
  BY_HAND,
  BY_TIME,
  BY_WORKFLOW,
  FlowStep,
  FlowValues,
  hoursToWait,
  readValues,
  stepAfter,
  stepOf,
  valuesAbout,
} from '@marketplace/automation/workflows/util';
import type { WorkflowRunStep } from '@marketplace/entities/workflow-run/model';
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
import { AutomationWorld, Change, Refusal, Thing } from './automation-world';
import { OneAtATime } from './one-at-a-time';
import { runStep } from './run-step';
import { topicOf } from './topics';

/** One starts another, which starts a third. More than that is most likely going round in circles. */
export const MOST_IN_A_ROW = 3;
const HOUR = 3_600_000;
const TOO_OFTEN = 'It ran more often in an hour than it may';

export interface StartOptions {
  /** A topic, `schedule`, `by-hand` or `workflow`. */
  readonly startedBy: string;
  readonly startedById?: string;
  readonly about?: About;
  readonly values?: FlowValues;
}

/**
 * Really runs workflows, for one market. The browser can only try them out.
 *
 * Whatever a workflow does, whoever looks after it has to be allowed to do at
 * that moment. It runs only so often in an hour, and only so many of them can
 * start each other.
 */
export class WorkflowRunner {
  private readonly items: AutomationItems;
  readonly approvals: ApprovalDesk;
  /** How many workflows led to what is happening right now. */
  private readonly depth = new AsyncLocalStorage<number>();
  /** When each one started within the last hour. */
  private readonly starts = new Map<string, readonly number[]>();
  private readonly turns = new OneAtATime();
  /** Until when the clock has looked after schedules. */
  private lookedUntil: Date;

  constructor(private readonly world: AutomationWorld) {
    this.items = new AutomationItems(world);
    this.approvals = new ApprovalDesk(world, this.items);
    this.lookedUntil = world.now();
  }

  /** Starts whatever waits for this, and goes on with runs that do. Nobody has to wait for it. */
  async hear(change: Change): Promise<void> {
    const topic = topicOf(change);
    if (!topic) return;
    const about = { kind: change.kind, item: change.item };
    for (const workflow of await this.items.switchedOn()) {
      if (triggerIn(flowOf(workflow))?.uses === topic) {
        await this.start(workflow, { startedBy: topic, about });
      }
    }
    for (const run of await this.items.waiting()) {
      if (run.aboutId !== change.item.id) continue;
      await this.goOnIf(run.id, ({ settings }) =>
        settings['for'] === 'topic' && settings['topic'] === topic
          ? 'next'
          : undefined,
      );
    }
  }

  /** What time brings: schedules, the end of waiting, and answers that never came. */
  async look(): Promise<void> {
    const now = this.world.now();
    const since = this.lookedUntil;
    this.lookedUntil = now;
    for (const workflow of await this.items.switchedOn()) {
      const trigger = triggerIn(flowOf(workflow));
      if (trigger?.uses !== BY_TIME) continue;
      const [next] = nextRuns(readSchedule(trigger.settings), since);
      // Once, also when several were missed while the server was away.
      if (next && next <= now) {
        await this.start(workflow, { startedBy: BY_TIME });
      }
    }
    for (const { id, resumeAt } of await this.items.waiting()) {
      if (!resumeAt || Date.parse(resumeAt) > now.getTime()) continue;
      await this.goOnIf(id, ({ settings }) =>
        settings['for'] === 'topic' ? 'too-late' : 'next',
      );
    }
  }

  /** @returns the run, or nothing when it already ran too often within this hour */
  async start(
    workflow: KeptWorkflow,
    { startedBy, startedById, about, values }: StartOptions,
  ): Promise<KeptRun | undefined> {
    const depth = this.depth.getStore() ?? 0;
    const often = this.countStart(workflow);
    // One of them tells what happened. A flood of them would be the next problem.
    if (often > workflow.limitPerHour + 1) return undefined;
    const problem =
      depth >= MOST_IN_A_ROW
        ? 'Workflows started each other too often'
        : often > workflow.limitPerHour
          ? TOO_OFTEN
          : undefined;
    const now = this.world.now().toISOString();
    const run = (await this.world.items.create('workflow-run', {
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
      await this.tellOwner(workflow, problem);
      return run;
    }
    const first = triggerIn(flowOfRun(workflow, run));
    return this.turns.do(run.id, () => this.walk(run, workflow, first));
  }

  /** Because somebody wants it now. */
  async startByHand(
    workflow: KeptWorkflow,
    personId: string,
  ): Promise<KeptRun> {
    const isByHand = triggerIn(flowOf(workflow))?.uses === BY_HAND;
    if (workflow.kind !== 'flow' || workflow.status !== 'on' || !isByHand) {
      throw new Refusal('This workflow can’t be started by hand');
    }
    const run = await this.start(workflow, {
      startedBy: BY_HAND,
      startedById: personId,
    });
    if (!run || run.status === 'stopped') {
      throw new Refusal(run?.problem ?? TOO_OFTEN);
    }
    return run;
  }

  /** Says yes or no. Fails when this person wasn't asked. */
  answer(
    runId: string,
    personId: string,
    said: { readonly answer: 'approved' | 'declined'; readonly note?: string },
  ): Promise<KeptRun> {
    return this.turns.do(runId, async () => {
      const { run, workflow, step, kept } = await this.placeOf(runId);
      if (step?.type !== 'approval' || run.status !== 'waiting') {
        throw new Refusal('Nobody is asked about this any more');
      }
      const answered = await this.approvals.answer(
        run,
        step,
        kept,
        personId,
        said,
      );
      return this.afterAnswer(answered, workflow, step);
    });
  }

  /** Once more from the step that failed. */
  retry(runId: string): Promise<KeptRun> {
    return this.turns.do(runId, async () => {
      const { run, workflow, step } = await this.placeOf(runId);
      if (run.status !== 'failed') {
        throw new Refusal('Only what failed can be tried again');
      }
      const again = await this.items.change(run, {
        status: 'running',
        steps: run.steps.slice(0, -1),
        problem: undefined,
        finishedAt: undefined,
      });
      return this.walk(again, workflow, step);
    });
  }

  stop(runId: string): Promise<KeptRun> {
    return this.turns.do(runId, async () => {
      const run = await this.items.run(runId);
      if (run.status === 'done' || run.status === 'stopped') {
        throw new Refusal('It is already over');
      }
      return this.items.change(run, {
        status: 'stopped',
        resumeAt: undefined,
        finishedAt: this.world.now().toISOString(),
      });
    });
  }

  /** From one step to the next, until it is over or has to wait. */
  private async walk(
    start: KeptRun,
    workflow: KeptWorkflow,
    first: FlowStep | undefined,
  ): Promise<KeptRun> {
    const flow = flowOfRun(workflow, start);
    const done = new Set(start.steps.map(({ stepId }) => stepId));
    let run = start;
    let step = first;
    while (step) {
      // Nothing with a circle is published. This holds as well when that is ever wrong.
      if (done.has(step.id)) {
        return this.fail(
          run,
          workflow,
          'It came back to a step it already did',
        );
      }
      done.add(step.id);
      const kept = await runStep(step, {
        run,
        workflow,
        world: this.world,
        items: this.items,
        inTurn: (work) => this.depth.run(start.depth + 1, work),
        start: (id) => this.startOther(id, start),
      });
      run = await this.items.change(run, {
        steps: [...run.steps, kept],
        values: { ...run.values, ...kept.output },
      });
      if (kept.result === 'failed') {
        return this.fail(run, workflow, kept.problem ?? '');
      }
      if (kept.result === 'waiting') return this.wait(run, workflow, step);
      step = kept.port ? stepAfter(flow, step.id, kept.port) : undefined;
    }
    return this.finish(run, workflow);
  }

  private async wait(
    run: KeptRun,
    workflow: KeptWorkflow,
    step: FlowStep,
  ): Promise<KeptRun> {
    if (step.type === 'approval') {
      return this.afterAnswer(
        await this.items.change(run, { status: 'waiting' }),
        workflow,
        step,
      );
    }
    const end = this.world.now().getTime() + hoursToWait(step.settings) * HOUR;
    return this.items.change(run, {
      status: 'waiting',
      resumeAt: new Date(end).toISOString(),
    });
  }

  /** Asks whoever is next, or goes on once everybody said what they think. */
  private async afterAnswer(
    run: KeptRun,
    workflow: KeptWorkflow,
    step: FlowStep,
  ): Promise<KeptRun> {
    const { run: after, decided } = await this.approvals.goOn(run, step);
    return decided ? this.leave(after, workflow, step, decided) : after;
  }

  /** Goes on with a run that still waits when it is its turn. */
  private goOnIf(
    runId: string,
    portOf: (step: FlowStep) => string | undefined,
  ): Promise<KeptRun> {
    return this.turns.do(runId, async () => {
      const { run, workflow, step } = await this.placeOf(runId);
      if (run.status !== 'waiting') return run;
      if (!step)
        return this.fail(run, workflow, 'The step it waits in is gone');
      if (step.type === 'approval')
        return this.afterAnswer(run, workflow, step);
      const port = portOf(step);
      return port ? this.leave(run, workflow, step, port) : run;
    });
  }

  private async leave(
    run: KeptRun,
    workflow: KeptWorkflow,
    step: FlowStep,
    port: string,
  ): Promise<KeptRun> {
    const next = await this.items.change(run, {
      status: 'running',
      resumeAt: undefined,
      steps: run.steps.map((one) =>
        one.stepId === step.id ? { ...one, result: 'done', port } : one,
      ),
    });
    return this.walk(
      next,
      workflow,
      stepAfter(flowOfRun(workflow, run), step.id, port),
    );
  }

  private async startOther(id: string, by: KeptRun): Promise<string> {
    const other = await this.items.workflow(id);
    const canStart = triggerIn(flowOf(other))?.uses === BY_WORKFLOW;
    if (other.status !== 'on' || !canStart) {
      throw new Refusal('The other workflow can’t be started');
    }
    const about = await this.items.about(by);
    const run = await this.start(other, { startedBy: BY_WORKFLOW, about });
    if (!run || run.status === 'stopped') {
      throw new Refusal(run?.problem ?? TOO_OFTEN);
    }
    return run.id;
  }

  /** Where a run is, as it is kept now. */
  private async placeOf(runId: string) {
    const run = await this.items.run(runId);
    const workflow = await this.items.workflow(run.workflowId);
    const kept = run.steps.at(-1) as WorkflowRunStep;
    const step = kept && stepOf(flowOfRun(workflow, run), kept.stepId);
    return { run, workflow, step, kept };
  }

  private async finish(run: KeptRun, workflow: KeptWorkflow): Promise<KeptRun> {
    const finishedAt = this.world.now().toISOString();
    const after = await this.items.change(run, { status: 'done', finishedAt });
    await this.countResult(workflow, true);
    return after;
  }

  private async fail(
    run: KeptRun,
    workflow: KeptWorkflow,
    problem: string,
  ): Promise<KeptRun> {
    const finishedAt = this.world.now().toISOString();
    const after = await this.items.change(run, {
      status: 'failed',
      problem,
      finishedAt,
    });
    await this.countResult(workflow, false);
    await this.tellOwner(workflow, problem);
    return after;
  }

  private tellOwner(
    { ownerId, name }: KeptWorkflow,
    problem: string,
  ): Promise<void> {
    return this.world.tell(ownerId, {
      topic: 'workflow.failed',
      text: 'The workflow “{name}” needs you: {problem}',
      values: { name, problem },
      tone: 'danger',
    });
  }

  /** How it is doing, for lists. */
  private countResult({ id }: KeptWorkflow, isGood: boolean): Promise<unknown> {
    return this.turns.do(id, async () => {
      // As it is now: others may have finished since this one started.
      const { runs, successRate } = await this.items.workflow(id);
      const good = (runs * successRate) / 100 + Number(isGood);
      return this.world.items.change('workflow', id, {
        runs: runs + 1,
        successRate: Math.round((good / (runs + 1)) * 1_000) / 10,
        lastRunAt: this.world.now().toISOString(),
      });
    });
  }

  private countStart({ id }: KeptWorkflow): number {
    const now = this.world.now().getTime();
    const recent = (this.starts.get(id) ?? []).filter((at) => at > now - HOUR);
    this.starts.set(id, [...recent, now]);
    return recent.length + 1;
  }
}

/** What people call it, for lists. */
function nameOf(item: Thing): string {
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
