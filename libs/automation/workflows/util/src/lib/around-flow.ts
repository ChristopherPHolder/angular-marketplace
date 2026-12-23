import {
  decide,
  readTable,
} from '@marketplace/automation/decision-tables/util';
import { readFlow } from './flow';
import { compareFlows } from './compare-flows';
import {
  Workflow,
  publishedDefinition,
} from '@marketplace/entities/workflow/model';
import type { FlowSurroundings } from './check-flow';
import type { Decide } from './walk-flow';

type Known = Pick<Workflow, 'id' | 'kind' | 'status' | 'version' | 'versions'>;

/** What a workflow can use of all the others: only what was published and is still there. */
export function aroundFlow(
  workflows: readonly Known[],
  id?: string,
): FlowSurroundings {
  const usable = workflows.filter(isUsable);
  const idsOf = (kind: Workflow['kind']) =>
    usable.filter((one) => one.kind === kind).map((one) => one.id);
  const tables = usable
    .filter(({ kind }) => kind === 'table')
    .map((table) => [
      table.id,
      readTable(publishedDefinition(table)).outputs.map((output) => ({
        ...output,
        example: exampleOf(output),
      })),
    ]);
  return {
    ...(id ? { id } : {}),
    tables: Object.fromEntries(tables),
    approvals: idsOf('approval'),
    workflows: idsOf('flow'),
  };
}

/** Answers for the decision tables among these. */
export function decideWith(workflows: readonly Known[]): Decide {
  return (tableId, values) => {
    const table = workflows.find(({ id }) => id === tableId);
    return table && isUsable(table)
      ? decide(readTable(publishedDefinition(table)), values)?.answer
      : undefined;
  };
}

export const isUsable = ({ version, status }: Known) =>
  version > 0 && status !== 'archived';

function exampleOf({
  type,
  options = [],
  min = 0,
}: {
  readonly type: string;
  readonly options?: readonly { readonly value: string }[];
  readonly min?: number;
}): string | number | boolean {
  if (type === 'yes-no') return true;
  if (type === 'choice') return options[0]?.value ?? '';
  return type === 'text' ? '' : min;
}

/** Whether somebody went on working since, so what they see isn't what runs. */
export function hasUnpublished(
  workflow: Pick<Workflow, 'kind' | 'definition' | 'version' | 'versions'>,
): boolean {
  const published = publishedDefinition(workflow);
  const { kind, definition } = workflow;
  if (published === undefined) return false;
  // Moving a step on the canvas changes nothing about what runs.
  return kind === 'flow'
    ? compareFlows(readFlow(published), readFlow(definition)).length > 0
    : JSON.stringify(published) !== JSON.stringify(definition);
}
