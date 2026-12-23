import type { DemoStart } from '@marketplace/sources/demo/connection';
import {
  type Chance,
  WORLD_WORKFLOWS,
  runDays,
} from '@marketplace/sources/made-up/world';
import type { WorkflowRun } from '@marketplace/entities/workflow-run/model';
import { walk } from './walk';
import { whatHappened } from './what-happened';

/** Without what is worked out each time: names that follow from the rest. */
export type WorkflowRunRecord = Omit<
  WorkflowRun,
  'workflowName' | 'startedByName'
>;

/** Runs on the first day, the same ones every time the server starts. */
export function makeWorkflowRuns(
  demo: DemoStart,
  chance: Chance,
): readonly WorkflowRunRecord[] {
  const now = demo.now();
  const all = WORLD_WORKFLOWS.filter(
    ({ kind, runs }) => kind === 'flow' && runs > 0,
  ).flatMap((workflow) => {
    const trigger = workflow.trigger ?? 'by-hand';
    return runDays(workflow, Math.min(12, workflow.runs)).map((day, index) => {
      const {
        values,
        daysAgo = day,
        ...about
      } = whatHappened(trigger, index, demo, chance);
      const startedAt = demo.at(-daysAgo);
      return {
        workflowId: workflow.id,
        version: workflow.version,
        startedBy: trigger,
        ...about,
        isTest: false,
        depth: 0,
        startedAt,
        ...walk(workflow, values, new Date(startedAt), now, chance),
      };
    });
  });
  return all
    .sort((one, other) => one.startedAt.localeCompare(other.startedAt))
    .map((run, index) => ({
      ...run,
      id: `demo:${index + 1}`,
      number: `R-${5_001 + index}`,
    }));
}
