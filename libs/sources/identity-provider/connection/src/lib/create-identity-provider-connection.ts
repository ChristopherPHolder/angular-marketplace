import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Reach, IdentityProviderAccount } from './identity-provider-account';
import {
  DEMO_KEY,
  IdentityProviderInMemory,
} from './identity-provider-in-memory';

export interface IdentityProviderOptions {
  /** How to reach the real one. Without it, a stand-in answers from memory. */
  readonly fetch?: typeof globalThis.fetch;
  /** The secret key. It never leaves our server. */
  readonly key?: string;
  readonly now?: () => Date;
  /** For tests, which have no time to wait. */
  readonly wait?: Reach['wait'];
}

/** Keeps accounts and passwords, and says who somebody is. */
export class IdentityProviderConnection {
  private readonly accounts = new Map<string, IdentityProviderAccount>();

  constructor(
    private readonly reach: Reach,
    private readonly standIn?: IdentityProviderInMemory,
  ) {}

  /** Every market has an account of its own there. */
  account(market: MarketConfiguration): IdentityProviderAccount {
    this.standIn?.open(market);
    const known = this.accounts.get(market.market);
    if (known) return known;
    const account = new IdentityProviderAccount(market.market, this.reach);
    this.accounts.set(market.market, account);
    return account;
  }
}

/** Reaches the identity provider. Once per server is enough. */
export function createIdentityProviderConnection({
  fetch,
  key = DEMO_KEY,
  now = () => new Date(),
  wait = (milliseconds) =>
    new Promise((resolve) => setTimeout(resolve, milliseconds)),
}: IdentityProviderOptions = {}): IdentityProviderConnection {
  const standIn = fetch ? undefined : new IdentityProviderInMemory(now);
  return new IdentityProviderConnection(
    { fetch: fetch ?? standIn?.fetch ?? globalThis.fetch, key, now, wait },
    standIn,
  );
}
