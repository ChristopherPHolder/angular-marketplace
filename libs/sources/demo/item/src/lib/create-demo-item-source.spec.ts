import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { ItemDraft } from '@marketplace/entities/item/model';
import { itemProblem } from '@marketplace/entities/item/model';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoItemSource } from './create-demo-item-source';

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
const draft: ItemDraft = {
  name: 'Pier lantern',
  number: 'N-9001',
  kind: 'single',
  categoryId: 'demo:1',
  pictures: [],
  price: { amount: 40, currency: 'EUR' },
};

describe(createDemoItemSource, () => {
  it('has items from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(60);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [item.categoryName]);
    expect(names.filter((name) => name?.startsWith('demo:'))).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const found = await setup().find(['demo:2', '1', 'demo:9999']);

    expect(found.map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
  });

  it('keeps a new one and fills in the rest', async () => {
    const source = setup();

    const made = await source.create(draft);

    expect(made).toMatchObject({ status: 'draft', completeness: 0 });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoItemSource(harbour, connection);
    const elsewhere = createDemoItemSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { name: 'Pier lantern again' });

    expect(await here.find([id])).toMatchObject([
      { name: 'Pier lantern again' },
    ]);
    expect(await elsewhere.find([id])).toEqual([]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(
      source.change(id, { status: 'approved' }),
    ).rejects.toMatchObject({ status: 409 });
  });

  it('forgets what was removed', async () => {
    const source = setup();

    await source.remove('demo:1');

    await expect(source.remove('demo:1')).rejects.toMatchObject({
      status: 404,
    });
  });

  it('is more complete with every detail', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    const after = await source.change(id, {
      brand: 'Velmora',
      description: 'It glows.',
    });

    expect(after).toMatchObject({
      completeness: 40,
      missing: ['A picture', 'A barcode', 'The weight'],
    });
    await expect(source.change(id, { barcode: '123' })).rejects.toMatchObject({
      status: 409,
    });
  });

  it('has nothing in it that breaks a rule', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    expect(items.map(itemProblem).filter(Boolean)).toEqual([]);
  });
});

function setup() {
  return createDemoItemSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
