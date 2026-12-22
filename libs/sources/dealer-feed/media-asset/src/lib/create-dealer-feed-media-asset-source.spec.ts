import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDealerFeedConnection } from '@marketplace/sources/dealer-feed/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDealerFeedMediaAssetSource } from './create-dealer-feed-media-asset-source';
import { toMediaAsset } from './to-media-asset';

const theirs = {
  id: '7',
  STATUS: 'READY',
  NAME: 'front.jpg',
  FILE_TYPE: 'VIDEO',
  PREVIEW: '/pictures/7.jpg',
  ORIGINAL: '/pictures/7.jpg',
  URL: '/media/front.jpg',
  CAPTION: 'Seen from the front',
  TAKEN_BY: 'Studio Fennel',
  FOLDER: 'Products',
  TAGS: 'front|detail',
  FILE_SIZE: '20001',
  LENGTH: '6',
  CLIP_START: '2',
  CLIP_END: '2',
  DEALER_CONTACT_NO: 'demo:7',
  DEALER_CONTACT: 'A name',
  TAKEN_ON: '09.03.2026',
} as const;
const ours = {
  id: 'dealer-feed:7',
  status: 'ready',
  name: 'front.jpg',
  kind: 'video',
  picture: { src: '/pictures/7.jpg', alt: '', width: 960, height: 720 },
  original: { src: '/pictures/7.jpg', alt: '', width: 960, height: 720 },
  address: '/media/front.jpg',
  alt: 'Seen from the front',
  credit: 'Studio Fennel',
  folder: 'Products',
  tags: ['front', 'detail'],
  bytes: 20001,
  seconds: 6,
  clipStart: 2,
  clipEnd: 2,
  ownerId: 'demo:7',
  ownerName: 'A name',
  uploadedAt: '2026-03-09T00:00:00.000Z',
} as const;

describe(toMediaAsset, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toMediaAsset(theirs)).toEqual(ours);
  });

  it('copes with a word it never heard', () => {
    expect(toMediaAsset({ ...theirs, STATUS: 'brand-new' }).status).toBe(
      'processing',
    );
  });
});

describe(createDealerFeedMediaAssetSource, () => {
  it('has what is there, under ids that name the source', async () => {
    const { items, total } = await setup().list({ pageSize: 100 });

    expect(total).toBeGreaterThan(4);
    expect(items.filter(({ id }) => !id.startsWith('dealer-feed:'))).toEqual(
      [],
    );
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const source = setup();
    const {
      items: [first, second],
    } = await source.list();

    const found = await source.find([
      second.id,
      'dealer-feed:nothing',
      first.id,
    ]);

    expect(found).toEqual([second, first]);
  });

  it('says what it can’t do, and refuses it', async () => {
    const source = setup();

    expect(source.cannot).toEqual(['create', 'change', 'remove']);
    await expect(
      source.create({
        status: 'ready',
        name: 'front.jpg',
        kind: 'video',
        picture: { src: '/pictures/7.jpg', alt: '', width: 960, height: 720 },
        original: { src: '/pictures/7.jpg', alt: '', width: 960, height: 720 },
        alt: 'Seen from the front',
        credit: 'Studio Fennel',
        folder: 'Products',
        tags: ['front', 'detail'],
        bytes: 20001,
        clipStart: 2,
        clipEnd: 2,
        ownerId: 'demo:7',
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
  return createDealerFeedMediaAssetSource(
    harbour,
    createDealerFeedConnection({ now: fixedClock().now }),
  );
}
