import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { CoverDraft } from '@marketplace/entities/cover/model';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoCoverSource } from './create-demo-cover-source';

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
const draft: CoverDraft = {
  product: 'Parcel cover',
  userId: 'demo:1',
  premium: { amount: 5, currency: 'EUR' },
  insured: { amount: 500, currency: 'EUR' },
  excess: { amount: 20, currency: 'EUR' },
  startsAt: '2027-01-01T00:00:00Z',
  endsAt: '2027-03-01T00:00:00Z',
};

describe(createDemoCoverSource, () => {
  it('has covers from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(60);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [item.userName, item.listingName]);
    expect(names.filter((name) => name?.startsWith('demo:'))).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const found = await setup().find(['demo:2', '1', 'demo:9999']);

    expect(found.map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
  });

  it('keeps a new one and fills in the rest', async () => {
    const source = setup();

    const made = await source.create(draft);

    expect(made).toMatchObject({ status: 'quoted', userName: 'Ada Field' });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoCoverSource(harbour, connection);
    const elsewhere = createDemoCoverSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { product: 'Parcel cover again' });

    expect(await here.find([id])).toMatchObject([
      { product: 'Parcel cover again' },
    ]);
    expect(await elsewhere.find([id])).toEqual([]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(
      source.change(id, { status: 'expired' }),
    ).rejects.toMatchObject({ status: 409 });
  });

  it('forgets what was removed', async () => {
    const source = setup();

    await source.remove('demo:1');

    await expect(source.remove('demo:1')).rejects.toMatchObject({
      status: 404,
    });
  });
});

function setup() {
  return createDemoCoverSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
