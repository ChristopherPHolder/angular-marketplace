import { readWorkflow } from './read-workflow';
import { workflowWords, selectWorkflows } from './select-workflows';
import type { Workflow } from './workflow';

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

describe(readWorkflow, () => {
  it('reads what we send, and nothing else', () => {
    expect(readWorkflow({ ...workflow, surprise: true })).toEqual(workflow);
  });

  it('refuses it without name', () => {
    expect(readWorkflow({ ...workflow, name: undefined })).toBeUndefined();
    expect(readWorkflow({ ...workflow, status: 'made-up' })).toBeUndefined();
    expect(readWorkflow('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readWorkflow({ ...workflow, purpose: Symbol() })).toEqual(workflow);
  });
});

describe(selectWorkflows, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...workflow, id: `demo:${id}` }));
    const all = [workflow, ...others];

    expect(workflowWords(workflow)).toContain('Check large orders');
    expect(
      selectWorkflows(all, { text: 'check', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectWorkflows(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectWorkflows(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
