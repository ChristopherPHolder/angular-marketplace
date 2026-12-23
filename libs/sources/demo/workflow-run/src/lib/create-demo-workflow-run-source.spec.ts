import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { WorkflowRunDraft } from '@marketplace/entities/workflow-run/model';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoWorkflowRunSource } from './create-demo-workflow-run-source';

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
const draft: WorkflowRunDraft = {
  workflowId: 'demo:1',
  startedBy: 'order.placed',
  isTest: false,
};

describe(createDemoWorkflowRunSource, () => {
  it('has runs from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(60);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [
      item.workflowName,
      item.startedByName,
    ]);
    expect(names.filter((name) => name?.startsWith('demo:'))).toEqual([]);
  });

  it('says in words what each step did', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    const names = items.flatMap(({ steps }) => steps.map(({ name }) => name));
    expect(names.filter((name) => /^[a-z]/.test(name))).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const found = await setup().find(['demo:2', '1', 'demo:9999']);

    expect(found.map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
  });

  it('keeps a new one and fills in the rest', async () => {
    const source = setup();

    const made = await source.create(draft);

    expect(made).toMatchObject({ status: 'running' });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoWorkflowRunSource(harbour, connection);
    const elsewhere = createDemoWorkflowRunSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { startedBy: 'order.placed again' });

    expect(await here.find([id])).toMatchObject([
      { startedBy: 'order.placed again' },
    ]);
    expect(await elsewhere.find([id])).toEqual([]);
  });

  it('forgets what was removed', async () => {
    const source = setup();

    await source.remove('demo:1');

    await expect(source.remove('demo:1')).rejects.toMatchObject({
      status: 404,
    });
  });

  it('tells the whole way of a run, one step after the other', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    for (const { steps, status, values } of items) {
      expect(steps[0].type).toBe('trigger');
      const text = JSON.stringify(steps.map(({ input }) => input));
      expect(text, JSON.stringify(values)).not.toMatch(/\{\w+\}/);
      const last = steps[steps.length - 1];
      expect(
        ['running', 'waiting', 'failed'].includes(status)
          ? last.result
          : 'done',
      ).toBe(status === 'done' ? 'done' : status);
    }
    expect(new Set(items.map(({ status }) => status)).size).toBeGreaterThan(2);
  });
});

function setup() {
  return createDemoWorkflowRunSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
