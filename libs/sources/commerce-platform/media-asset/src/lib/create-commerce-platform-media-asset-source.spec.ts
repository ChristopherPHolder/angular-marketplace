import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createCommercePlatformConnection } from '@marketplace/sources/commerce-platform/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createCommercePlatformMediaAssetSource } from './create-commerce-platform-media-asset-source';
import { fromMediaAsset, toMediaAsset } from './to-media-asset';

const theirs = {
  id: '7',
  status: 'READY',
  filename: 'front.jpg',
  content_type: 'VIDEO',
  preview: {
    url: '/pictures/7.jpg',
    alt_text: 'From the front',
    dimensions: [960, 720],
  },
  original: {
    url: '/pictures/7.jpg',
    alt_text: 'From the front',
    dimensions: [960, 720],
  },
  url: '/media/front.jpg',
  alt: 'Seen from the front',
  credit: 'Studio Fennel',
  folder: 'Products',
  tags: ['front', 'detail'],
  size: 20001,
  seconds: 6,
  clip_start: 2,
  clip_end: 2,
  uploaded_by: '7',
  uploaded_by_name: 'A name',
  created_at: '2026-03-09T00:00:00.000Z',
} as const;
const ours = {
  id: 'commerce-platform:7',
  status: 'ready',
  name: 'front.jpg',
  kind: 'video',
  picture: {
    src: '/pictures/7.jpg',
    alt: 'From the front',
    width: 960,
    height: 720,
  },
  original: {
    src: '/pictures/7.jpg',
    alt: 'From the front',
    width: 960,
    height: 720,
  },
  address: '/media/front.jpg',
  alt: 'Seen from the front',
  credit: 'Studio Fennel',
  folder: 'Products',
  tags: ['front', 'detail'],
  bytes: 20001,
  seconds: 6,
  clipStart: 2,
  clipEnd: 2,
  ownerId: 'commerce-platform:7',
  ownerName: 'A name',
  uploadedAt: '2026-03-09T00:00:00.000Z',
} as const;

describe(toMediaAsset, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toMediaAsset(theirs)).toEqual(ours);
  });

  it('copes with a word it never heard', () => {
    expect(toMediaAsset({ ...theirs, status: 'brand-new' }).status).toBe(
      'processing',
    );
  });
});

describe(fromMediaAsset, () => {
  it('leaves out what they decide themselves', () => {
    expect(fromMediaAsset(ours)).toEqual({
      status: 'READY',
      filename: 'front.jpg',
      content_type: 'VIDEO',
      preview: {
        url: '/pictures/7.jpg',
        alt_text: 'From the front',
        dimensions: [960, 720],
      },
      original: {
        url: '/pictures/7.jpg',
        alt_text: 'From the front',
        dimensions: [960, 720],
      },
      alt: 'Seen from the front',
      credit: 'Studio Fennel',
      folder: 'Products',
      tags: ['front', 'detail'],
      size: 20001,
      clip_start: 2,
      clip_end: 2,
      uploaded_by: '7',
    });
  });
});

describe(createCommercePlatformMediaAssetSource, () => {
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
      status: 'ready',
      name: 'front.jpg',
      kind: 'video',
      picture: {
        src: '/pictures/7.jpg',
        alt: 'From the front',
        width: 960,
        height: 720,
      },
      original: {
        src: '/pictures/7.jpg',
        alt: 'From the front',
        width: 960,
        height: 720,
      },
      alt: 'Seen from the front',
      credit: 'Studio Fennel',
      folder: 'Products',
      tags: ['front', 'detail'],
      bytes: 20001,
      clipStart: 2,
      clipEnd: 2,
      ownerId: 'commerce-platform:7',
    });

    expect(made.id).toMatch(/^commerce-platform:/);
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('dates a new one today, however long the server runs already', async () => {
    const clock = fixedClock();
    const source = setup(clock.now);
    clock.advance({ days: 3 });

    const { uploadedAt } = await source.create({
      status: 'ready',
      name: 'front.jpg',
      kind: 'video',
      picture: {
        src: '/pictures/7.jpg',
        alt: 'From the front',
        width: 960,
        height: 720,
      },
      original: {
        src: '/pictures/7.jpg',
        alt: 'From the front',
        width: 960,
        height: 720,
      },
      alt: 'Seen from the front',
      credit: 'Studio Fennel',
      folder: 'Products',
      tags: ['front', 'detail'],
      bytes: 20001,
      clipStart: 2,
      clipEnd: 2,
      ownerId: 'commerce-platform:7',
    });

    expect(uploadedAt).toBe('2026-03-12T12:00:00.000Z');
  });

  it('says what it can’t do, and refuses it', async () => {
    const source = setup();

    expect(source.cannot).toEqual(['change']);
    await expect(
      source.change('commerce-platform:1', {}),
    ).rejects.toMatchObject({ status: 405 });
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
  return createCommercePlatformMediaAssetSource(
    harbour,
    createCommercePlatformConnection({ now }),
  );
}
