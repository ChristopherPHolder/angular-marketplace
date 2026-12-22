import type { MediaAsset } from './media-asset';
import {
  canMediaAssetBecome,
  clippedAddress,
  fileSizeOf,
  isMediaAssetOpen,
  isMediaAssetUsable,
  nextMediaAssetStatuses,
} from './media-asset-rules';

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
const create = (changes: Partial<MediaAsset> = {}): MediaAsset => ({
  ...mediaAsset,
  ...changes,
});

describe('the rules of a file', () => {
  it('goes from processing only where it may', () => {
    const one = create({ status: 'processing' });

    expect(nextMediaAssetStatuses(one)).toEqual(['ready', 'rejected']);
    expect(canMediaAssetBecome(one, 'ready')).toBe(true);
    expect(canMediaAssetBecome(one, 'archived')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isMediaAssetOpen(create({ status: 'processing' }))).toBe(true);
    expect(isMediaAssetOpen(create({ status: 'ready' }))).toBe(false);
  });

  it('picks a unit people would use', () => {
    expect(fileSizeOf({ bytes: 420 })).toEqual({ value: 420, unit: 'byte' });
    expect(fileSizeOf({ bytes: 2_450_000 })).toEqual({
      value: 2.5,
      unit: 'megabyte',
    });
  });

  it('starts and stops a video where somebody cut it', () => {
    const address = '/tour.mp4';

    expect(clippedAddress({ address })).toBe('/tour.mp4');
    expect(clippedAddress({ address, clipStart: 2.5 })).toBe('/tour.mp4#t=2.5');
    expect(clippedAddress({ address, clipStart: 0, clipEnd: 8 })).toBe(
      '/tour.mp4#t=0,8',
    );
  });

  it('wants a description for an image', () => {
    expect(isMediaAssetUsable(create({ status: 'ready', kind: 'image' }))).toBe(
      false,
    );
    expect(
      isMediaAssetUsable(
        create({ status: 'ready', kind: 'image', alt: 'A door' }),
      ),
    ).toBe(true);
    expect(isMediaAssetUsable(create({ status: 'ready', kind: 'audio' }))).toBe(
      true,
    );
  });
});
