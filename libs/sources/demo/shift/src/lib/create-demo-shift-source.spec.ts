import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { ShiftDraft } from '@marketplace/entities/shift/model';
import { shiftProblem } from '@marketplace/entities/shift/model';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoShiftSource } from './create-demo-shift-source';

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
const draft: ShiftDraft = {
  work: 'Lighthouse',
  team: 'office',
  startsAt: '2026-05-04T08:00:00Z',
  endsAt: '2026-05-04T16:00:00Z',
  breakMinutes: 45,
};

describe(createDemoShiftSource, () => {
  it('has shifts from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(60);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [item.userName, item.storeName]);
    expect(names.filter((name) => name?.startsWith('demo:'))).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const found = await setup().find(['demo:2', '1', 'demo:9999']);

    expect(found.map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
  });

  it('keeps a new one and fills in the rest', async () => {
    const source = setup();

    const made = await source.create(draft);

    expect(made).toMatchObject({ status: 'open' });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoShiftSource(harbour, connection);
    const elsewhere = createDemoShiftSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { work: 'Lighthouse again' });

    expect(await here.find([id])).toMatchObject([{ work: 'Lighthouse again' }]);
    expect(await elsewhere.find([id])).toEqual([]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(
      source.change(id, { status: 'confirmed' }),
    ).rejects.toMatchObject({ status: 409 });
  });

  it('forgets what was removed', async () => {
    const source = setup();

    await source.remove('demo:1');

    await expect(source.remove('demo:1')).rejects.toMatchObject({
      status: 404,
    });
  });

  it('has a plan that works', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    expect(
      items.map((shift) => shiftProblem(shift, items)).filter(Boolean),
    ).toEqual([]);
  });
});

function setup() {
  return createDemoShiftSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
