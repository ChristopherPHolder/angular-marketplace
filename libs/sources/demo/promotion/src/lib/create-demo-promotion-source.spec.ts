import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { PromotionDraft } from '@marketplace/entities/promotion/model';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoPromotionSource } from './create-demo-promotion-source';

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
const draft: PromotionDraft = {
  name: 'Pier party',
  kind: 'percentage',
  percentage: 10,
  startsAt: '2026-03-10T00:00:00Z',
  endsAt: '2026-03-20T00:00:00Z',
};

describe(createDemoPromotionSource, () => {
  it('has promotions from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(60);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [item.sellerName]);
    expect(names.filter((name) => name?.startsWith('demo:'))).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const found = await setup().find(['demo:2', '1', 'demo:9999']);

    expect(found.map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
  });

  it('keeps a new one and fills in the rest', async () => {
    const source = setup();

    const made = await source.create(draft);

    expect(made).toMatchObject({ status: 'draft' });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoPromotionSource(harbour, connection);
    const elsewhere = createDemoPromotionSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { name: 'Pier party again' });

    expect(await here.find([id])).toMatchObject([{ name: 'Pier party again' }]);
    expect(await elsewhere.find([id])).toEqual([]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(source.change(id, { status: 'paused' })).rejects.toMatchObject(
      { status: 409 },
    );
  });

  it('starts and ends when it was planned to', async () => {
    const clock = fixedClock();
    const source = createDemoPromotionSource(
      harbour,
      createDemoConnection({ now: clock.now }),
    );
    const { id } = await source.create({ ...draft, status: 'planned' });
    const status = async () => (await source.find([id]))[0].status;

    expect(await status()).toBe('planned');
    clock.advance({ days: 1 });
    expect(await status()).toBe('active');
    clock.advance({ days: 10 });
    expect(await status()).toBe('ended');
  });

  it('can’t end before it starts', async () => {
    await expect(
      setup().create({ ...draft, endsAt: draft.startsAt }),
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
  return createDemoPromotionSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
