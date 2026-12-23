import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { ReviewDraft } from '@marketplace/entities/review/model';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoReviewSource } from './create-demo-review-source';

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
const draft: ReviewDraft = {
  rating: 5,
  title: 'Floats',
  text: 'And it is fast.',
  authorId: 'demo:1',
  listingId: 'demo:4',
  sellerId: 'demo:1',
  pictures: [],
};

describe(createDemoReviewSource, () => {
  it('has reviews from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(60);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [
      item.authorName,
      item.listingName,
      item.sellerName,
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
      status: 'pending',
      authorName: 'Ada Field',
      sellerName: 'Harbour Supply',
    });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoReviewSource(harbour, connection);
    const elsewhere = createDemoReviewSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { title: 'Floats again' });

    expect(await here.find([id])).toMatchObject([{ title: 'Floats again' }]);
    expect(await elsewhere.find([id])).toEqual([]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(source.change(id, { status: 'hidden' })).rejects.toMatchObject(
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
});

function setup() {
  return createDemoReviewSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
