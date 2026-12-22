import {
  ApprovalChain,
  readChain,
} from '@marketplace/automation/approvals/util';
import {
  DecisionTable,
  readTable,
} from '@marketplace/automation/decision-tables/util';
import {
  Flow,
  FlowStep,
  readFlow,
} from '@marketplace/automation/workflows/util';
import type { WorkflowRun } from '@marketplace/entities/workflow-run/model';
import {
  Workflow,
  publishedDefinition,
} from '@marketplace/entities/workflow/model';
import { AutomationWorld, Refusal, Thing } from './automation-world';

export type KeptRun = Thing & WorkflowRun;
export type KeptWorkflow = Thing & Workflow;
/** What a run is about, as it is now. */
export interface About {
  readonly kind: string;
  readonly item: Thing;
}

/** Workflows, tables, chains and runs, read as what they are. */
export class AutomationItems {
  constructor(private readonly world: AutomationWorld) {}

  async workflow(id: string): Promise<KeptWorkflow> {
    const [found] = await this.world.items.find('workflow', [id]);
    if (!found) throw new Refusal('This workflow doesn’t exist');
    return found as KeptWorkflow;
  }

  /** All that are switched on and can start by themselves. */
  async switchedOn(): Promise<readonly KeptWorkflow[]> {
    const filters = { kind: 'flow', status: 'on' };
    const all = await this.world.items.all('workflow', { filters });
    return all as readonly KeptWorkflow[];
  }

  async run(id: string): Promise<KeptRun> {
    const [found] = await this.world.items.find('workflow-run', [id]);
    if (!found) throw new Refusal('This run doesn’t exist');
    return found as KeptRun;
  }

  async waiting(): Promise<readonly KeptRun[]> {
    const filters = { status: 'waiting' };
    const all = await this.world.items.all('workflow-run', { filters });
    return all as readonly KeptRun[];
  }

  async change(run: KeptRun, changes: Partial<WorkflowRun>): Promise<KeptRun> {
    const after = await this.world.items.change(
      'workflow-run',
      run.id,
      changes,
    );
    return after as KeptRun;
  }

  async table({ settings }: FlowStep): Promise<DecisionTable> {
    return readTable(await this.published(settings['tableId'], 'table'));
  }

  async chain({ settings }: FlowStep): Promise<ApprovalChain> {
    return readChain(await this.published(settings['chainId'], 'approval'));
  }

  async about({
    aboutKind: kind,
    aboutId,
  }: KeptRun): Promise<About | undefined> {
    if (!kind || !aboutId) return undefined;
    const [item] = await this.world.items.find(kind, [aboutId]);
    if (!item) throw new Refusal('What this was about is gone');
    return { kind, item };
  }

  private async published(id: unknown, kind: Workflow['kind']) {
    const [found] = await this.world.items.find('workflow', [String(id)]);
    const workflow = found as KeptWorkflow | undefined;
    const isUsable = workflow?.kind === kind && workflow.status !== 'archived';
    return isUsable ? publishedDefinition(workflow) : undefined;
  }
}

/** What runs now. */
export const flowOf = (workflow: Workflow): Flow =>
  readFlow(publishedDefinition(workflow));

/** What was published when the run began: changing a workflow never changes what is already under way. */
export const flowOfRun = (
  { versions }: Workflow,
  { version }: WorkflowRun,
): Flow =>
  readFlow(versions.find(({ number }) => number === version)?.definition);

export const triggerIn = ({ steps }: Flow): FlowStep | undefined =>
  steps.find(({ type }) => type === 'trigger');
