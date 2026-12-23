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
import type { KeptWorkflow } from './automation-items';
import { AutomationWorld, Colleague, Refusal } from './automation-world';

/** More would make every list of workflows slow. */
const MOST_VERSIONS = 30;

/**
 * Makes what somebody worked on count from now on. Checked again here, because
 * a browser can send anything.
 */
export async function publishWorkflow(
  world: AutomationWorld,
  workflow: KeptWorkflow,
  person: Colleague,
  note: string,
): Promise<KeptWorkflow> {
  const { kind, definition, version, versions } = workflow;
  if (workflow.status === 'archived') {
    throw new Refusal('Take it out of the archive first');
  }
  if (kind === 'flow') {
    const flow = readFlow(definition);
    await refuseBrokenFlow(world, workflow, flow);
    refuseMoreThanTheyMay(flow, person);
  } else if (kind === 'table') {
    if (!isTableReady(checkTable(readTable(definition)))) refuseBroken();
  } else if (kind === 'approval') {
    if (!isChainReady(checkChain(readChain(definition)))) refuseBroken();
  } else {
    throw new Refusal('This can’t be published here');
  }
  const next: WorkflowVersion = {
    number: Math.max(version, ...versions.map(({ number }) => number)) + 1,
    note,
    publishedById: person.id,
    publishedByName: person.name,
    publishedAt: world.now().toISOString(),
    definition,
  };
  const changes: Partial<Workflow> = {
    version: next.number,
    versions: [...versions, next].slice(-MOST_VERSIONS),
    ...(kind === 'flow' && { trigger: triggerName(definition) }),
  };
  const { id } = workflow;
  const after = await world.items.change('workflow', id, changes, person);
  return after as KeptWorkflow;
}

async function refuseBrokenFlow(
  { items }: AutomationWorld,
  { id }: KeptWorkflow,
  flow: Flow,
): Promise<void> {
  const others = (await items.all('workflow')) as readonly KeptWorkflow[];
  const problems = checkFlow(flow, aroundFlow(others, id));
  if (!isFlowReady(problems)) refuseBroken();
}

/**
 * From now on it works for this person: what it does, it does in their name.
 * Nobody can put somebody else in charge, only themselves.
 */
export async function takeOver(
  world: AutomationWorld,
  { id, kind, definition, versions, version }: KeptWorkflow,
  person: Colleague,
): Promise<KeptWorkflow> {
  if (kind === 'flow') {
    const published = versions.find(({ number }) => number === version);
    refuseMoreThanTheyMay(
      readFlow(published?.definition ?? definition),
      person,
    );
  }
  const changes = { ownerId: person.id };
  const after = await world.items.change('workflow', id, changes, person);
  return after as KeptWorkflow;
}

/** Nobody gets a colleague's workflow to do what they may not do themselves. */
function refuseMoreThanTheyMay(
  { steps }: Flow,
  { permissions = [] }: Colleague,
): void {
  const isAllowed = steps
    .filter(({ type }) => type === 'action')
    .every(({ uses }) =>
      permissions.includes(actionOf(uses)?.permission ?? ''),
    );
  if (!isAllowed) {
    throw new Refusal('It does something you may not do yourself');
  }
}

function refuseBroken(): never {
  throw new Refusal('Correct what is missing first');
}

const triggerName = (definition: Workflow['definition']) =>
  readFlow(definition).steps.find(({ type }) => type === 'trigger')?.uses;
