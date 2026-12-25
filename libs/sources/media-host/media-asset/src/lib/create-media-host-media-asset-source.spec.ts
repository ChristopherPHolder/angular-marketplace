import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createMediaHostConnection } from '@marketplace/sources/media-host/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createMediaHostMediaAssetSource } from './create-media-host-media-asset-source';
import { fromMediaAsset, toMediaAsset } from './to-media-asset';

const theirs = {
  id: '7',
  status: 'active',
  filename: 'front.jpg',
  resource_type: 'video',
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
  secure_url: '/media/front.jpg',
  alt_text: 'Seen from the front',
  credit_line: 'Studio Fennel',
  folder: 'Products',
  tags: ['front', 'detail'],
  bytes: 20001,
  duration: 6,
  clip_start: 2,
  clip_end: 2,
  uploader_ref: 'demo:7',
  uploader_name: 'A name',
  created_ms: 1773014400000,
} as const;
const ours = {
  id: 'media-host:7',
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
  ownerId: 'demo:7',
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
      status: 'active',
      filename: 'front.jpg',
      resource_type: 'video',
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
      alt_text: 'Seen from the front',
      credit_line: 'Studio Fennel',
      folder: 'Products',
      tags: ['front', 'detail'],
      bytes: 20001,
      clip_start: 2,
      clip_end: 2,
      uploader_ref: 'demo:7',
    });
  });
});

describe(createMediaHostMediaAssetSource, () => {
  it.effect('has what is there, under ids that name the source', () =>
    Effect.gen(function* () {
      const { items, total } = yield* setup().list({ pageSize: 100 });

      expect(total).toBeGreaterThan(4);
      expect(items.filter(({ id }) => !id.startsWith('media-host:'))).toEqual(
        [],
      );
    }),
  );

  it.effect('makes one that can be found afterwards', () =>
    Effect.gen(function* () {
      const source = setup();

      const made = yield* source.create({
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
        ownerId: 'demo:7',
      });

      expect(made.id).toMatch(/^media-host:/);
      expect(yield* source.find([made.id])).toEqual([made]);
    }),
  );

  it.effect('dates a new one today, however long the server runs already', () =>
    Effect.gen(function* () {
      const clock = fixedClock();
      const source = setup(clock.now);
      clock.advance({ days: 3 });

      const { uploadedAt } = yield* source.create({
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
        ownerId: 'demo:7',
      });

      expect(uploadedAt).toBe('2026-03-12T12:00:00.000Z');
    }),
  );

  it.effect('changes one thing and keeps the rest', () =>
    Effect.gen(function* () {
      const source = setup();
      const {
        items: [before],
      } = yield* source.list();

      yield* source.change(before.id, { name: 'Something else' });

      expect(yield* source.find([before.id])).toEqual([
        { ...before, name: 'Something else' },
      ]);
    }),
  );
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
  return createMediaHostMediaAssetSource(
    harbour,
    createMediaHostConnection({ now }),
  );
}
