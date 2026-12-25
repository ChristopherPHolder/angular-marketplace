import type { Market } from './market';
import { canBeVisited, hasModule } from './market-rules';

const tradingMarket: Market = {
  id: 'demo:1',
  status: 'draft',
  name: 'Alder Homes',
  clientId: 'demo:1',
  clientName: 'Somebody',
  address: 'alder-homes.invalid',
  country: 'AT',
  language: 'en',
  currency: 'EUR',
  blueprint: 'Goods',
  modules: ['purchase/bag'],
  listings: 40,
  version: 1,
};
const create = (changes: Partial<Market> = {}): Market => ({
  ...tradingMarket,
  ...changes,
});

describe('the rules of a market', () => {
  it('can only be visited after it opened', () => {
    expect(canBeVisited(create({ status: 'draft' }))).toBe(false);
    expect(canBeVisited(create({ status: 'maintenance' }))).toBe(true);
  });

  it('finds a module by its area too', () => {
    const market = create({ modules: ['purchase/bag'] });

    expect(hasModule(market, 'purchase')).toBe(true);
    expect(hasModule(market, 'purchase/offers')).toBe(false);
  });
});
