import type { Asset } from './asset';
import {
  assetProblem,
  canAssetBecome,
  isAssetOpen,
  nextAssetStatuses,
} from './asset-rules';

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
const create = (changes: Partial<Asset> = {}): Asset => ({
  ...asset,
  ...changes,
});

describe('the rules of a thing to lend', () => {
  it('goes from available only where it may', () => {
    const one = create({ status: 'available' });

    expect(nextAssetStatuses(one)).toEqual(['out', 'workshop', 'retired']);
    expect(canAssetBecome(one, 'out')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isAssetOpen(create({ status: 'available' }))).toBe(true);
    expect(isAssetOpen(create({ status: 'retired' }))).toBe(false);
  });

  it('says what is wrong', () => {
    expect(
      assetProblem(
        create({
          dayRate: { amount: 20, currency: 'EUR' },
          deposit: { amount: 10, currency: 'EUR' },
        }),
      ),
    ).toBe('The deposit covers at least a day');
    expect(
      assetProblem(
        create({
          dayRate: { amount: 20, currency: 'EUR' },
          deposit: { amount: 80, currency: 'EUR' },
        }),
      ),
    ).toBeUndefined();
  });
});
