import { Effect } from 'effect';
import { readChain } from '@marketplace/automation/approvals/util';
import { readTable } from '@marketplace/automation/decision-tables/util';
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
import { Conflict, Item } from '@marketplace/server/http';
import { AutomationWorld } from './automation-world';

export type KeptRun = Item & WorkflowRun;
export type KeptWorkflow = Item & Workflow;
/** What a run is about, as it is now. */
export interface About {
  readonly kind: string;
  readonly item: Item;
}

export type AutomationItems = ReturnType<typeof automationItems>;

/** Workflows, tables, chains and runs, read as what they are. */
export function automationItems({ items }: AutomationWorld) {
  const one = Effect.fnUntraced(function* (
    kind: string,
    id: string,
    otherwise: string,
  ) {
    const [found] = yield* items.find(kind, [id]);
    if (!found) return yield* new Conflict({ message: otherwise });
    return found;
  });

  const published = (id: unknown, kind: Workflow['kind']) =>
    Effect.map(items.find('workflow', [String(id)]), ([found]) => {
      const workflow = found as KeptWorkflow | undefined;
      const isUsable =
        workflow?.kind === kind && workflow.status !== 'archived';
      return isUsable ? publishedDefinition(workflow) : undefined;
    });

  return {
    workflow: (id: string) =>
      Effect.map(
        one('workflow', id, 'This workflow doesn’t exist'),
        (found) => found as KeptWorkflow,
      ),
    /** All that are switched on and can start by themselves. */
    switchedOn: Effect.map(
      items.all('workflow', { filters: { kind: 'flow', status: 'on' } }),
      (all) => all as readonly KeptWorkflow[],
    ),
    run: (id: string) =>
      Effect.map(
        one('workflow-run', id, 'This run doesn’t exist'),
        (found) => found as KeptRun,
      ),
    waiting: Effect.map(
      items.all('workflow-run', { filters: { status: 'waiting' } }),
      (all) => all as readonly KeptRun[],
    ),
    change: ({ id }: KeptRun, changes: Partial<WorkflowRun>) =>
      Effect.map(
        items.change('workflow-run', id, changes),
        (after) => after as KeptRun,
      ),
    table: ({ settings }: FlowStep) =>
      Effect.map(published(settings['tableId'], 'table'), readTable),
    chain: ({ settings }: FlowStep) =>
      Effect.map(published(settings['chainId'], 'approval'), readChain),
    about: Effect.fnUntraced(function* ({ aboutKind: kind, aboutId }: KeptRun) {
      if (!kind || !aboutId) return undefined;
      const item = yield* one(kind, aboutId, 'What this was about is gone');
      return { kind, item } satisfies About;
    }),
  };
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
