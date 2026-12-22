import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createPartnerMarketplaceConnection } from '@marketplace/sources/partner-marketplace/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createPartnerMarketplaceCategorySource } from './create-partner-marketplace-category-source';
import { toCategory } from './to-category';

const theirs = {
  id: '7',
  status: 'hidden',
  name: 'New in',
  slug: 'new-in',
  parentId: '7',
  parentName: 'A name',
  text: 'Checked, cleaned and ready to go.',
  imageUrl: '/pictures/7.jpg',
  productTypes: ['item'],
  rank: 2,
  adCount: 1,
  onFrontPage: true,
} as const;
const ours = {
  id: 'partner-marketplace:7',
  status: 'hidden',
  name: 'New in',
  path: 'new-in',
  parentId: 'partner-marketplace:7',
  parentName: 'A name',
  description: 'Checked, cleaned and ready to go.',
  picture: { src: '/pictures/7.jpg', alt: '', width: 960, height: 720 },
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

describe(createPartnerMarketplaceCategorySource, () => {
  it('has what is there, under ids that name the source', async () => {
    const { items, total } = await setup().list({ pageSize: 100 });

    expect(total).toBeGreaterThan(4);
    expect(
      items.filter(({ id }) => !id.startsWith('partner-marketplace:')),
    ).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const source = setup();
    const {
      items: [first, second],
    } = await source.list();

    const found = await source.find([
      second.id,
      'partner-marketplace:nothing',
      first.id,
    ]);

    expect(found).toEqual([second, first]);
  });

  it('says what it can’t do, and refuses it', async () => {
    const source = setup();

    expect(source.cannot).toEqual(['create', 'change', 'remove']);
    await expect(
      source.create({
        status: 'hidden',
        name: 'New in',
        path: 'new-in',
        parentId: 'partner-marketplace:7',
        description: 'Checked, cleaned and ready to go.',
        picture: { src: '/pictures/7.jpg', alt: '', width: 960, height: 720 },
        types: ['item'],
        position: 2,
        featured: true,
      }),
    ).rejects.toMatchObject({ status: 405 });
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
  return createPartnerMarketplaceCategorySource(
    harbour,
    createPartnerMarketplaceConnection({ now: fixedClock().now }),
  );
}
