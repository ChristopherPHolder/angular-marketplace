import type { Workflow } from './workflow';
import {
  canWorkflowBecome,
  hoursSaved,
  isWorkflowOpen,
  nextWorkflowStatuses,
  publishedDefinition,
  workflowHealth,
  workflowProblem,
} from './workflow-rules';

const workflow: Workflow = {
  id: 'demo:1',
  status: 'draft',
  name: 'Check large orders',
  kind: 'flow',
  team: 'orders',
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  definition: { steps: [], links: [] },
  limitPerHour: 10,
  minutesSaved: 1,
  version: 1,
  versions: [
    {
      number: 1,
      note: 'The first one',
      publishedById: 'demo:1',
      publishedByName: 'Somebody',
      publishedAt: '2026-03-09T12:00:00Z',
      definition: { steps: [], links: [] },
    },
  ],
  runs: 0,
  successRate: 70,
  updatedAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Workflow> = {}): Workflow => ({
  ...workflow,
  ...changes,
});

describe('the rules of a workflow', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextWorkflowStatuses(one)).toEqual(['on', 'archived']);
    expect(canWorkflowBecome(one, 'on')).toBe(true);
    expect(canWorkflowBecome(one, 'paused')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isWorkflowOpen(create({ status: 'draft' }))).toBe(true);
    expect(isWorkflowOpen(create({ status: 'archived' }))).toBe(false);
  });

  it('runs what was published, not what somebody is working on', () => {
    const versions = [1, 2].map((number) => ({
      number,
      note: '',
      publishedById: 'demo:3',
      publishedByName: 'Noor Vale',
      publishedAt: '2026-03-09T12:00:00Z',
      definition: { from: number },
    }));

    expect(
      publishedDefinition(
        create({ version: 2, versions, definition: { from: 3 } }),
      ),
    ).toEqual({ from: 2 });
    expect(
      publishedDefinition(create({ version: 0, versions: [] })),
    ).toBeUndefined();
  });

  it('is only switched on once it was published', () => {
    expect(workflowProblem(create({ status: 'on', version: 0 }))).toBe(
      'Publish it before you switch it on',
    );
    expect(
      workflowProblem(create({ status: 'on', version: 1 })),
    ).toBeUndefined();
    expect(workflowProblem(create({ limitPerHour: 0 }))).toBe(
      'It can run between 1 and 1,000 times an hour',
    );
  });

  it('counts only what went well', () => {
    expect(hoursSaved({ runs: 120, minutesSaved: 10, successRate: 50 })).toBe(
      10,
    );
  });

  it('says when somebody should look at it', () => {
    const on = { status: 'on' as const, runs: 40 };

    expect(workflowHealth({ ...on, successRate: 99 })).toBe('good');
    expect(workflowHealth({ ...on, successRate: 85 })).toBe('watch');
    expect(workflowHealth({ ...on, successRate: 20 })).toBe('bad');
    expect(workflowHealth({ ...on, runs: 0, successRate: 0 })).toBe('good');
    expect(
      workflowHealth({ status: 'paused', runs: 40, successRate: 20 }),
    ).toBe('off');
  });
});
