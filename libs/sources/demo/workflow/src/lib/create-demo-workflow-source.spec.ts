import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { WorkflowDraft } from '@marketplace/entities/workflow/model';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoWorkflowSource } from './create-demo-workflow-source';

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
const draft: WorkflowDraft = {
  name: 'Say hello',
  kind: 'flow',
  team: 'customers',
  ownerId: 'demo:3',
  definition: { steps: [], links: [] },
  limitPerHour: 30,
  minutesSaved: 2,
};

describe(createDemoWorkflowSource, () => {
  it('has workflows from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(5);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [item.ownerName]);
    expect(names.filter((name) => name?.startsWith('demo:'))).toEqual([]);
  });

  it('did something else before, and still does what was published last', async () => {
    const { items } = await setup().list({ pageSize: 200 });
    const flows = items.filter(
      ({ kind, versions }) => kind === 'flow' && versions.length > 1,
    );

    expect(flows.length).toBeGreaterThan(3);
    for (const { definition, version, versions } of flows) {
      expect(versions.map(({ number }) => number)).toContain(version);
      expect(versions.at(-1)?.definition).toEqual(definition);
      expect(versions.at(-2)?.definition).not.toEqual(definition);
    }
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const found = await setup().find(['demo:2', '1', 'demo:9999']);

    expect(found.map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
  });

  it('keeps a new one and fills in the rest', async () => {
    const source = setup();

    const made = await source.create(draft);

    expect(made).toMatchObject({
      status: 'draft',
      ownerName: 'Noor Vale',
      version: 0,
      runs: 0,
    });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoWorkflowSource(harbour, connection);
    const elsewhere = createDemoWorkflowSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { name: 'Say hello again' });

    expect(await here.find([id])).toMatchObject([{ name: 'Say hello again' }]);
    expect(await elsewhere.find([id])).toEqual([]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(source.change(id, { status: 'paused' })).rejects.toMatchObject(
      { status: 409 },
    );
  });

  it('forgets what was removed', async () => {
    const source = setup();

    await source.remove('demo:1');

    await expect(source.remove('demo:1')).rejects.toMatchObject({
      status: 404,
    });
  });

  it('is only switched on once it was published', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(source.change(id, { status: 'on' })).rejects.toMatchObject({
      status: 409,
    });
  });
});

function setup() {
  return createDemoWorkflowSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
