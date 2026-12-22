import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Reach, MapProviderAccount } from './map-provider-account';
import { DEMO_KEY, MapProviderInMemory } from './map-provider-in-memory';

export interface MapProviderOptions {
  /** How to reach the real one. Without it, a stand-in answers from memory. */
  readonly fetch?: typeof globalThis.fetch;
  /** The secret key. It never leaves our server. */
  readonly key?: string;
  readonly now?: () => Date;
  /** For tests, which have no time to wait. */
  readonly wait?: Reach['wait'];
}

/** Finds places, names points, draws the ground, and keeps saved addresses. */
export class MapProviderConnection {
  private readonly accounts = new Map<string, MapProviderAccount>();

  constructor(
    private readonly reach: Reach,
    private readonly standIn?: MapProviderInMemory,
  ) {}

  /** Every market has an account of its own there. */
  account(market: MarketConfiguration): MapProviderAccount {
    this.standIn?.open(market);
    const known = this.accounts.get(market.market);
    if (known) return known;
    const account = new MapProviderAccount(market.market, this.reach);
    this.accounts.set(market.market, account);
    return account;
  }
}

/** Reaches the map provider. Once per server is enough. */
export function createMapProviderConnection({
  fetch,
  key = DEMO_KEY,
  now = () => new Date(),
  wait = (milliseconds) =>
    new Promise((resolve) => setTimeout(resolve, milliseconds)),
}: MapProviderOptions = {}): MapProviderConnection {
  const standIn = fetch ? undefined : new MapProviderInMemory(now);
  return new MapProviderConnection(
    { fetch: fetch ?? standIn?.fetch ?? globalThis.fetch, key, now, wait },
    standIn,
  );
}
