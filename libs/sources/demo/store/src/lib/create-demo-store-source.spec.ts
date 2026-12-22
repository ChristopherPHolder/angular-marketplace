import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { StoreDraft } from '@marketplace/entities/store/model';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoStoreSource } from './create-demo-store-source';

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
const draft: StoreDraft = {
  name: 'The pier',
  managerId: 'demo:3',
  street: '3 Ferry Quay',
  postalCode: '30150',
  city: 'Port Alder',
  country: 'ES',
  phone: '+00 555 0199',
  coordinates: { latitude: 47.2, longitude: 9.6 },
  timeZone: 'Europe/Vienna',
  hours: [],
  closures: [],
  services: [],
  area: 40,
};

describe(createDemoStoreSource, () => {
  it('has stores from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(5);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [item.managerName]);
    expect(names.filter((name) => name?.startsWith('demo:'))).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const found = await setup().find(['demo:2', '1', 'demo:9999']);

    expect(found.map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
  });

  it('keeps a new one and fills in the rest', async () => {
    const source = setup();

    const made = await source.create(draft);

    expect(made).toMatchObject({ status: 'planned', managerName: 'Noor Vale' });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoStoreSource(harbour, connection);
    const elsewhere = createDemoStoreSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { name: 'The pier again' });

    expect(await here.find([id])).toMatchObject([{ name: 'The pier again' }]);
    expect(await elsewhere.find([id])).toEqual([]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(
      source.change(id, { status: 'on-a-break' }),
    ).rejects.toMatchObject({ status: 409 });
  });

  it('forgets what was removed', async () => {
    const source = setup();

    await source.remove('demo:1');

    await expect(source.remove('demo:1')).rejects.toMatchObject({
      status: 404,
    });
  });

  it('opens once it says when', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(source.change(id, { status: 'open' })).rejects.toMatchObject({
      status: 409,
    });
    const open = await source.change(id, {
      status: 'open',
      hours: [{ weekday: 1, opens: '09:00', closes: '18:00' }],
    });

    expect(open.openedAt).toBe('2026-03-09T12:00:00.000Z');
  });
});

function setup() {
  return createDemoStoreSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
