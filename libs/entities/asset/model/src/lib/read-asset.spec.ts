import { readAsset } from './read-asset';
import { assetWords, selectAssets } from './select-assets';
import type { Asset } from './asset';

const asset: Asset = {
  id: 'demo:1',
  status: 'available',
  name: 'Hammer drill',
  tag: 'AS-101',
  kind: 'tool',
  dayRate: { amount: 5, currency: 'EUR' },
  deposit: { amount: 60, currency: 'EUR' },
  condition: 'new',
};

describe(readAsset, () => {
  it('reads what we send, and nothing else', () => {
    expect(readAsset({ ...asset, surprise: true })).toEqual(asset);
  });

  it('refuses it without name', () => {
    expect(readAsset({ ...asset, name: undefined })).toBeUndefined();
    expect(readAsset({ ...asset, status: 'made-up' })).toBeUndefined();
    expect(readAsset('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readAsset({ ...asset, picture: Symbol() })).toEqual(asset);
  });
});

describe(selectAssets, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...asset, id: `demo:${id}` }));
    const all = [asset, ...others];

    expect(assetWords(asset)).toContain('Hammer drill');
    expect(
      selectAssets(all, { text: 'hammer', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectAssets(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectAssets(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
