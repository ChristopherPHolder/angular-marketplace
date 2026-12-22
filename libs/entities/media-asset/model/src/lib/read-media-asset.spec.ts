import { readMediaAsset } from './read-media-asset';
import { mediaAssetWords, selectMediaAssets } from './select-media-assets';
import type { MediaAsset } from './media-asset';

const mediaAsset: MediaAsset = {
  id: 'demo:1',
  status: 'processing',
  name: 'front.jpg',
  kind: 'image',
  address: '/media/front.jpg',
  folder: 'Products',
  tags: ['front'],
  bytes: 20000,
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  uploadedAt: '2026-03-09T12:00:00Z',
};

describe(readMediaAsset, () => {
  it('reads what we send, and nothing else', () => {
    expect(readMediaAsset({ ...mediaAsset, surprise: true })).toEqual(
      mediaAsset,
    );
  });

  it('refuses it without name', () => {
    expect(readMediaAsset({ ...mediaAsset, name: undefined })).toBeUndefined();
    expect(
      readMediaAsset({ ...mediaAsset, status: 'made-up' }),
    ).toBeUndefined();
    expect(readMediaAsset('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readMediaAsset({ ...mediaAsset, picture: Symbol() })).toEqual(
      mediaAsset,
    );
  });
});

describe(selectMediaAssets, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...mediaAsset, id: `demo:${id}` }));
    const all = [mediaAsset, ...others];

    expect(mediaAssetWords(mediaAsset)).toContain('front.jpg');
    expect(
      selectMediaAssets(all, { text: 'front.jpg', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectMediaAssets(all, { filters: { id: 'demo:3' } }).items).toEqual(
      [others[1]],
    );
    expect(selectMediaAssets(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
