import { Effect } from 'effect';
import {
  checkChain,
  isChainReady,
  readChain,
} from '@marketplace/automation/approvals/util';
import {
  checkTable,
  isTableReady,
  readTable,
} from '@marketplace/automation/decision-tables/util';
import {
  Flow,
  actionOf,
  aroundFlow,
  checkFlow,
  isFlowReady,
  readFlow,
} from '@marketplace/automation/workflows/util';
import type {
  Workflow,
  WorkflowVersion,
} from '@marketplace/entities/workflow/model';
import { Conflict } from '@marketplace/server/http';
import type { KeptWorkflow } from './automation-items';
import { AutomationWorld, Colleague, rightNow } from './automation-world';

/** More would make every list of workflows slow. */
const MOST_VERSIONS = 30;

/**
 * Makes what somebody worked on count from now on. Checked again here, because
 * a browser can send anything.
 */
export const publishWorkflow = Effect.fn('publishWorkflow')(function* (
  { items }: AutomationWorld,
  workflow: KeptWorkflow,
  person: Colleague,
  note: string,
) {
  const { id, kind, definition, version, versions } = workflow;
  if (workflow.status === 'archived') {
    return yield* refuse('Take it out of the archive first');
  }
  if (kind === 'flow') {
    const flow = readFlow(definition);
    const others = (yield* items.all('workflow')) as readonly KeptWorkflow[];
    yield* refuseUnless(
      isFlowReady(checkFlow(flow, aroundFlow(others, id))),
      UNFINISHED,
    );
    yield* refuseUnless(mayDoAll(flow, person), TOO_MUCH);
  } else if (kind === 'table') {
    yield* refuseUnless(
      isTableReady(checkTable(readTable(definition))),
      UNFINISHED,
    );
  } else if (kind === 'approval') {
    yield* refuseUnless(
      isChainReady(checkChain(readChain(definition))),
      UNFINISHED,
    );
  } else {
    return yield* refuse('This can’t be published here');
  }
  const next: WorkflowVersion = {
    number: Math.max(version, ...versions.map(({ number }) => number)) + 1,
    note,
    publishedById: person.id,
    publishedByName: person.name,
    publishedAt: yield* rightNow,
    definition,
  };
  const changes: Partial<Workflow> = {
    version: next.number,
    versions: [...versions, next].slice(-MOST_VERSIONS),
    ...(kind === 'flow' && { trigger: triggerName(definition) }),
  };
  const after = yield* items.change('workflow', id, changes, person);
  return after as KeptWorkflow;
});

/**
 * From now on it works for this person: what it does, it does in their name.
 * Nobody can put somebody else in charge, only themselves.
 */
export const takeOver = Effect.fn('takeOver')(function* (
  { items }: AutomationWorld,
  { id, kind, definition, versions, version }: KeptWorkflow,
  person: Colleague,
) {
  if (kind === 'flow') {
    const published = versions.find(({ number }) => number === version);
    const flow = readFlow(published?.definition ?? definition);
    yield* refuseUnless(mayDoAll(flow, person), TOO_MUCH);
  }
  const changes = { ownerId: person.id };
  const after = yield* items.change('workflow', id, changes, person);
  return after as KeptWorkflow;
});

/** Nobody gets a colleague's workflow to do what they may not do themselves. */
const mayDoAll = ({ steps }: Flow, { permissions = [] }: Colleague): boolean =>
  steps
    .filter(({ type }) => type === 'action')
    .every(({ uses }) =>
      permissions.includes(actionOf(uses)?.permission ?? ''),
    );

const UNFINISHED = 'Correct what is missing first';
const TOO_MUCH = 'It does something you may not do yourself';

const refuse = (message: string) => new Conflict({ message });
const refuseUnless = (
  isFine: boolean,
  message: string,
): Effect.Effect<void, Conflict> => (isFine ? Effect.void : refuse(message));

const triggerName = (definition: Workflow['definition']) =>
  readFlow(definition).steps.find(({ type }) => type === 'trigger')?.uses;
