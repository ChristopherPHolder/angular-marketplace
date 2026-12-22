import type { WorkflowRun } from './workflow-run';
import {
  canWorkflowRunBecome,
  currentRunStep,
  isWorkflowRunOpen,
  nextWorkflowRunStatuses,
  runDuration,
  triedAgain,
} from './workflow-run-rules';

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
const create = (changes: Partial<WorkflowRun> = {}): WorkflowRun => ({
  ...workflowRun,
  ...changes,
});

describe('the rules of a run', () => {
  it('goes from running only where it may', () => {
    const one = create({ status: 'running' });

    expect(nextWorkflowRunStatuses(one)).toEqual([
      'waiting',
      'done',
      'failed',
      'stopped',
    ]);
    expect(canWorkflowRunBecome(one, 'waiting')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isWorkflowRunOpen(create({ status: 'running' }))).toBe(true);
    expect(isWorkflowRunOpen(create({ status: 'done' }))).toBe(false);
  });

  const step = {
    stepId: 'a',
    name: 'A step',
    type: 'action',
    result: 'done',
    startedAt: '2026-03-09T12:00:00Z',
    milliseconds: 40,
    attempts: 1,
  };

  it('knows where it is', () => {
    const failed = { ...step, stepId: 'b', result: 'failed' };

    expect(
      currentRunStep({
        steps: [step, failed, { ...step, stepId: 'c', result: 'skipped' }],
      }),
    ).toBe(failed);
    expect(currentRunStep({ steps: [step] })).toBe(step);
    expect(currentRunStep({ steps: [] })).toBeUndefined();
  });

  it('adds up how long it worked and finds what was tried again', () => {
    const slow = { ...step, milliseconds: 900, attempts: 3 };

    expect(runDuration({ steps: [step, slow] })).toBe(940);
    expect(triedAgain({ steps: [step, slow] })).toEqual([slow]);
  });
});
