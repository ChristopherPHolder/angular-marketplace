import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Reach, ShippingProviderAccount } from './shipping-provider-account';
import {
  DEMO_KEY,
  ShippingProviderInMemory,
} from './shipping-provider-in-memory';

export interface ShippingProviderOptions {
  /** How to reach the real one. Without it, a stand-in answers from memory. */
  readonly fetch?: typeof globalThis.fetch;
  /** The secret key. It never leaves our server. */
  readonly key?: string;
  readonly now?: () => Date;
  /** For tests, which have no time to wait. */
  readonly wait?: Reach['wait'];
}

/** Brings parcels and freight to buyers, and says what that costs. */
export class ShippingProviderConnection {
  private readonly accounts = new Map<string, ShippingProviderAccount>();

  constructor(
    private readonly reach: Reach,
    private readonly standIn?: ShippingProviderInMemory,
  ) {}

  /** Every market has an account of its own there. */
  account(market: MarketConfiguration): ShippingProviderAccount {
    this.standIn?.open(market);
    const known = this.accounts.get(market.market);
    if (known) return known;
    const account = new ShippingProviderAccount(market.market, this.reach);
    this.accounts.set(market.market, account);
    return account;
  }
}

/** Reaches the shipping provider. Once per server is enough. */
export function createShippingProviderConnection({
  fetch,
  key = DEMO_KEY,
  now = () => new Date(),
  wait = (milliseconds) =>
    new Promise((resolve) => setTimeout(resolve, milliseconds)),
}: ShippingProviderOptions = {}): ShippingProviderConnection {
  const standIn = fetch ? undefined : new ShippingProviderInMemory(now);
  return new ShippingProviderConnection(
    { fetch: fetch ?? standIn?.fetch ?? globalThis.fetch, key, now, wait },
    standIn,
  );
}
