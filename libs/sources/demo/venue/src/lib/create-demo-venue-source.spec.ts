import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { VenueDraft } from '@marketplace/entities/venue/model';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoVenueSource } from './create-demo-venue-source';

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
const draft: VenueDraft = {
  name: 'Ferry Shed',
  kind: 'theatre',
  city: 'Port Alder',
  plan: {
    width: 12,
    depth: 10,
    parts: [
      {
        id: 'A',
        name: 'Chairs',
        kind: 'rows',
        at: { x: 6, y: 5 },
        rows: [{ name: '1', seats: 8 }],
      },
    ],
    landmarks: [],
  },
  rooms: ['Shed'],
  access: [],
};

describe(createDemoVenueSource, () => {
  it('has halls from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(5);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [item.addressName]);
    expect(names.filter((name) => name?.startsWith('demo:'))).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const found = await setup().find(['demo:2', '1', 'demo:9999']);

    expect(found.map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
  });

  it('keeps a new one and fills in the rest', async () => {
    const source = setup();

    const made = await source.create(draft);

    expect(made).toMatchObject({ status: 'draft', capacity: 8 });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoVenueSource(harbour, connection);
    const elsewhere = createDemoVenueSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { name: 'Ferry Shed again' });

    expect(await here.find([id])).toMatchObject([{ name: 'Ferry Shed again' }]);
    expect(await elsewhere.find([id])).toEqual([]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(source.change(id, { status: 'closed' })).rejects.toMatchObject(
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

  it('stays closed while two rows have the same name', async () => {
    const source = setup();
    const [part] = draft.plan.parts;
    const { id } = await source.create({
      ...draft,
      plan: { ...draft.plan, parts: [part, part] },
    });

    await expect(source.change(id, { status: 'open' })).rejects.toMatchObject({
      status: 409,
      message: 'Two places have the same name',
    });
  });
});

function setup() {
  return createDemoVenueSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
