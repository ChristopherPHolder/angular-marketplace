import type { AreaMarket } from '@marketplace/server/plugins';
import type { ShippingProfile } from '@marketplace/selling/shipping/util';

/** What everybody starts with, so that the first listing needs no homework. */
const FIRST: readonly ShippingProfile[] = [
  {
    id: 'standard',
    name: 'Usual parcel',
    readyInDays: 1,
    regions: [
      { region: 'home', shipping: 4.9, fromDays: 1, toDays: 3 },
      { region: 'neighbours', shipping: 9.9, fromDays: 2, toDays: 5 },
    ],
  },
];

/** In memory. A client keeps them where its sellers are. */
export class ShippingProfiles {
  private readonly markets = new WeakMap<
    AreaMarket,
    Map<string, readonly ShippingProfile[]>
  >();

  of(market: AreaMarket, sellerId: string): readonly ShippingProfile[] {
    return this.markets.get(market)?.get(sellerId) ?? FIRST;
  }

  keep(
    market: AreaMarket,
    sellerId: string,
    profiles: readonly ShippingProfile[],
  ): readonly ShippingProfile[] {
    const sellers = this.markets.get(market) ?? new Map();
    this.markets.set(market, sellers.set(sellerId, profiles));
    return profiles;
  }
}
