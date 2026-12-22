import { readWorkflowRun } from './read-workflow-run';
import { workflowRunWords, selectWorkflowRuns } from './select-workflow-runs';
import type { WorkflowRun } from './workflow-run';

const workflowRun: WorkflowRun = {
  id: 'demo:1',
  status: 'running',
  number: 'R-5001',
  workflowId: 'demo:1',
  workflowName: 'Somebody',
  version: 1,
  startedBy: 'order.placed',
  steps: [
    {
      stepId: 'start',
      name: 'An order was placed',
      type: 'trigger',
      result: 'done',
      startedAt: '2026-03-09T12:00:00Z',
      milliseconds: 4,
      attempts: 1,
    },
  ],
  values: { total: 640 },
  isTest: false,
  depth: 0,
  startedAt: '2026-03-09T12:00:00Z',
};

describe(readWorkflowRun, () => {
  it('reads what we send, and nothing else', () => {
    expect(readWorkflowRun({ ...workflowRun, surprise: true })).toEqual(
      workflowRun,
    );
  });

  it('refuses it without number', () => {
    expect(
      readWorkflowRun({ ...workflowRun, number: undefined }),
    ).toBeUndefined();
    expect(
      readWorkflowRun({ ...workflowRun, status: 'made-up' }),
    ).toBeUndefined();
    expect(readWorkflowRun('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readWorkflowRun({ ...workflowRun, aboutKind: Symbol() })).toEqual(
      workflowRun,
    );
  });
});

describe(selectWorkflowRuns, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...workflowRun,
      id: `demo:${id}`,
    }));
    const all = [workflowRun, ...others];

    expect(workflowRunWords(workflowRun)).toContain('R-5001');
    expect(
      selectWorkflowRuns(all, { text: 'r-5001', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectWorkflowRuns(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(selectWorkflowRuns(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
