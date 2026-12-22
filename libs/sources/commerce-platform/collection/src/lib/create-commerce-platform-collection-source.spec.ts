import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createCommercePlatformConnection } from '@marketplace/sources/commerce-platform/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createCommercePlatformCollectionSource } from './create-commerce-platform-collection-source';
import { fromCollection, toCollection } from './to-collection';

const theirs = {
  id: '7',
  status: 'PUBLISHED',
  title: 'Quiet mornings',
  description: 'Picked by hand, renewed every week.',
  image: {
    url: '/pictures/7.jpg',
    alt_text: 'From the front',
    dimensions: [960, 720],
  },
  curator: 'The editors',
  source: 'AUTOMATIC',
  product_ids: ['7'],
  followers: 4,
  featured: true,
  updated_at: '2026-03-09T00:00:00.000Z',
} as const;
const ours = {
  id: 'commerce-platform:7',
  status: 'published',
  name: 'Quiet mornings',
  description: 'Picked by hand, renewed every week.',
  cover: {
    src: '/pictures/7.jpg',
    alt: 'From the front',
    width: 960,
    height: 720,
  },
  curator: 'The editors',
  kind: 'automatic',
  listingIds: ['commerce-platform:7'],
  followers: 4,
  featured: true,
  updatedAt: '2026-03-09T00:00:00.000Z',
} as const;

describe(toCollection, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toCollection(theirs)).toEqual(ours);
  });

  it('copes with a word it never heard', () => {
    expect(toCollection({ ...theirs, status: 'brand-new' }).status).toBe(
      'draft',
    );
  });
});

describe(fromCollection, () => {
  it('leaves out what they decide themselves', () => {
    expect(fromCollection(ours)).toEqual({
      status: 'PUBLISHED',
      title: 'Quiet mornings',
      description: 'Picked by hand, renewed every week.',
      image: {
        url: '/pictures/7.jpg',
        alt_text: 'From the front',
        dimensions: [960, 720],
      },
      curator: 'The editors',
      source: 'AUTOMATIC',
      product_ids: ['7'],
      featured: true,
    });
  });
});

describe(createCommercePlatformCollectionSource, () => {
  it('has what is there, under ids that name the source', async () => {
    const { items, total } = await setup().list({ pageSize: 100 });

    expect(total).toBeGreaterThan(4);
    expect(
      items.filter(({ id }) => !id.startsWith('commerce-platform:')),
    ).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const source = setup();
    const {
      items: [first, second],
    } = await source.list();

    const found = await source.find([
      second.id,
      'commerce-platform:nothing',
      first.id,
    ]);

    expect(found).toEqual([second, first]);
  });

  it('makes one that can be found afterwards', async () => {
    const source = setup();

    const made = await source.create({
      status: 'published',
      name: 'Quiet mornings',
      description: 'Picked by hand, renewed every week.',
      cover: {
        src: '/pictures/7.jpg',
        alt: 'From the front',
        width: 960,
        height: 720,
      },
      curator: 'The editors',
      kind: 'automatic',
      listingIds: ['commerce-platform:7'],
      featured: true,
    });

    expect(made.id).toMatch(/^commerce-platform:/);
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('dates a new one today, however long the server runs already', async () => {
    const clock = fixedClock();
    const source = setup(clock.now);
    clock.advance({ days: 3 });

    const { updatedAt } = await source.create({
      status: 'published',
      name: 'Quiet mornings',
      description: 'Picked by hand, renewed every week.',
      cover: {
        src: '/pictures/7.jpg',
        alt: 'From the front',
        width: 960,
        height: 720,
      },
      curator: 'The editors',
      kind: 'automatic',
      listingIds: ['commerce-platform:7'],
      featured: true,
    });

    expect(updatedAt).toBe('2026-03-12T12:00:00.000Z');
  });

  it('changes one thing and keeps the rest', async () => {
    const source = setup();
    const {
      items: [before],
    } = await source.list();

    await source.change(before.id, { name: 'Something else' });

    expect(await source.find([before.id])).toEqual([
      { ...before, name: 'Something else' },
    ]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create({
      status: 'published',
      name: 'Quiet mornings',
      description: 'Picked by hand, renewed every week.',
      cover: {
        src: '/pictures/7.jpg',
        alt: 'From the front',
        width: 960,
        height: 720,
      },
      curator: 'The editors',
      kind: 'automatic',
      listingIds: ['commerce-platform:7'],
      featured: true,
    });

    await expect(source.change(id, { status: 'draft' })).rejects.toMatchObject({
      status: 409,
    });
  });
});

function setup(now = fixedClock().now) {
  const harbour = mergeConfiguration({
    market: 'harbour',
    catalog: {
      bicycle: {
        label: 'Bicycle',
        attributes: [
          { name: 'gears', label: 'Gears', type: 'number', required: true },
        ],
      },
    },
  });
  return createCommercePlatformCollectionSource(
    harbour,
    createCommercePlatformConnection({ now }),
  );
}
