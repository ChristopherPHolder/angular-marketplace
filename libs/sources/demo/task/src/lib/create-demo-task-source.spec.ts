import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { TaskDraft } from '@marketplace/entities/task/model';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoTaskSource } from './create-demo-task-source';

const harbour = mergeConfiguration({
  market: 'harbour',
  name: 'Harbour',
  catalog: {
    bicycle: {
      label: 'Bicycle',
      attributes: [
        { name: 'gears', label: 'Gears', type: 'number', required: true },
        {
          name: 'frame',
          label: 'Frame',
          type: 'single-choice',
          options: ['Steel', 'Aluminium', 'Carbon'],
        },
      ],
    },
  },
});
const draft: TaskDraft = {
  title: 'Sweep the pier',
  kind: 'other',
  priority: 'low',
  createdById: 'demo:3',
  aboutKind: 'store',
  aboutId: 'demo:1',
  steps: [{ text: 'Find a broom', done: false }],
  dueAt: '2026-03-12T12:00:00Z',
};

describe(createDemoTaskSource, () => {
  it('has tasks from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(60);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [
      item.assigneeName,
      item.createdByName,
    ]);
    expect(names.filter((name) => name?.startsWith('demo:'))).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const found = await setup().find(['demo:2', '1', 'demo:9999']);

    expect(found.map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
  });

  it('keeps a new one and fills in the rest', async () => {
    const source = setup();

    const made = await source.create(draft);

    expect(made).toMatchObject({
      status: 'open',
      createdByName: 'Noor Vale',
      aboutName: 'Eastmere',
    });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoTaskSource(harbour, connection);
    const elsewhere = createDemoTaskSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { title: 'Sweep the pier again' });

    expect(await here.find([id])).toMatchObject([
      { title: 'Sweep the pier again' },
    ]);
    expect(await elsewhere.find([id])).toEqual([]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(
      source.change(id, { status: 'waiting' }),
    ).rejects.toMatchObject({ status: 409 });
  });

  it('forgets what was removed', async () => {
    const source = setup();

    await source.remove('demo:1');

    await expect(source.remove('demo:1')).rejects.toMatchObject({
      status: 404,
    });
  });

  it('is only done once every step is, and then says when', async () => {
    const source = setup();
    const { id, steps } = await source.create(draft);

    await expect(source.change(id, { status: 'done' })).rejects.toMatchObject({
      status: 409,
      message: 'There are steps left to do',
    });
    const done = await source.change(id, {
      status: 'done',
      steps: steps.map((step) => ({ ...step, done: true })),
    });

    expect(done.finishedAt).toBeDefined();
  });
});

function setup() {
  return createDemoTaskSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
