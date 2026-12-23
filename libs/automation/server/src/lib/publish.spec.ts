import type { FlowStep } from '@marketplace/automation/workflows/util';
import type { KeptWorkflow } from './automation-items';
import { MadeUpWorld } from './made-up-world';
import { publishWorkflow } from './publish';

const noor = {
  id: 'noor',
  name: 'Noor',
  permissions: ['automation.approvals.manage'],
};

describe(publishWorkflow, () => {
  it('counts versions and keeps the ones before', async () => {
    const { world, workflow } = createWorkflow();

    const first = await publishWorkflow(world, workflow, noor, 'The first one');
    const second = await publishWorkflow(world, first, noor, 'Again');

    expect(second).toMatchObject({
      version: 2,
      trigger: 'order.placed',
      versions: [
        { number: 1, note: 'The first one', publishedById: 'noor' },
        { number: 2, note: 'Again', publishedAt: '2026-03-09T12:00:00.000Z' },
      ],
    });
  });

  it('refuses what isn’t finished, whatever the browser said', async () => {
    const { world, workflow } = createWorkflow({ title: '' });

    await expect(publishWorkflow(world, workflow, noor, '')).rejects.toThrow(
      'Correct what is missing first',
    );
    expect(world.of('workflow')[0]['version']).toBe(0);
  });

  it('lets nobody publish what they may not do themselves', async () => {
    const { world, workflow } = createWorkflow();

    await expect(
      publishWorkflow(world, workflow, { ...noor, permissions: [] }, ''),
    ).rejects.toThrow('It does something you may not do yourself');
  });

  it('refuses a chain that asks nobody', async () => {
    const { world, workflow } = createWorkflow();
    const chain = { ...workflow, kind: 'approval' as const, definition: {} };

    await expect(publishWorkflow(world, chain, noor, '')).rejects.toThrow(
      'Correct what is missing first',
    );
  });
});

function createWorkflow(settings: object = {}) {
  const world = new MadeUpWorld();
  const step = (id: string, more: Partial<FlowStep>) => ({
    id,
    type: 'action',
    settings: {},
    x: 0,
    y: 0,
    ...more,
  });
  const definition = {
    steps: [
      step('s1', { type: 'trigger', uses: 'order.placed' }),
      step('s2', {
        uses: 'task.start',
        settings: {
          title: 'Look',
          kind: 'other',
          priority: 'low',
          dueInDays: 1,
          ...settings,
        },
      }),
    ],
    links: [{ from: 's1', port: 'next', to: 's2' }],
  };
  const workflow = world.add('workflow', {
    kind: 'flow',
    status: 'draft',
    version: 0,
    versions: [],
    definition,
  }) as KeptWorkflow;
  return { world, workflow };
}
