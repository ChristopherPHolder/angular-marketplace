import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createCommercePlatformConnection } from '@marketplace/sources/commerce-platform/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createCommercePlatformCategorySource } from './create-commerce-platform-category-source';
import { fromCategory, toCategory } from './to-category';

const theirs = {
  id: '7',
  status: 'HIDDEN',
  title: 'New in',
  handle: 'new-in',
  parent_id: '7',
  parent_name: 'A name',
  description: 'Checked, cleaned and ready to go.',
  image: {
    url: '/pictures/7.jpg',
    alt_text: 'From the front',
    dimensions: [960, 720],
  },
  product_types: ['item'],
  sort_order: 2,
  products_count: 1,
  featured: true,
} as const;
const ours = {
  id: 'commerce-platform:7',
  status: 'hidden',
  name: 'New in',
  path: 'new-in',
  parentId: 'commerce-platform:7',
  parentName: 'A name',
  description: 'Checked, cleaned and ready to go.',
  picture: {
    src: '/pictures/7.jpg',
    alt: 'From the front',
    width: 960,
    height: 720,
  },
  types: ['item'],
  position: 2,
  listings: 1,
  featured: true,
} as const;

describe(toCategory, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toCategory(theirs)).toEqual({
      ...ours,
      marketId: 'demo:1',
      marketName: '',
    });
  });

  it('copes with a word it never heard', () => {
    expect(toCategory({ ...theirs, status: 'brand-new' }).status).toBe(
      'visible',
    );
  });
});

describe(fromCategory, () => {
  it('leaves out what they decide themselves', () => {
    expect(fromCategory(ours)).toEqual({
      status: 'HIDDEN',
      title: 'New in',
      handle: 'new-in',
      parent_id: '7',
      description: 'Checked, cleaned and ready to go.',
      image: {
        url: '/pictures/7.jpg',
        alt_text: 'From the front',
        dimensions: [960, 720],
      },
      product_types: ['item'],
      sort_order: 2,
      featured: true,
    });
  });
});

describe(createCommercePlatformCategorySource, () => {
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
      status: 'hidden',
      name: 'New in',
      path: 'new-in',
      parentId: 'commerce-platform:7',
      description: 'Checked, cleaned and ready to go.',
      picture: {
        src: '/pictures/7.jpg',
        alt: 'From the front',
        width: 960,
        height: 720,
      },
      types: ['item'],
      position: 2,
      featured: true,
    });

    expect(made.id).toMatch(/^commerce-platform:/);
    expect(await source.find([made.id])).toEqual([made]);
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
});

function setup() {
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
  return createCommercePlatformCategorySource(
    harbour,
    createCommercePlatformConnection({ now: fixedClock().now }),
  );
}
