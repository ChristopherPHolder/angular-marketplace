import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Reach, CommercePlatformAccount } from './commerce-platform-account';
import {
  DEMO_KEY,
  CommercePlatformInMemory,
} from './commerce-platform-in-memory';

export interface CommercePlatformOptions {
  /** How to reach the real one. Without it, a stand-in answers from memory. */
  readonly fetch?: typeof globalThis.fetch;
  /** The secret key. It never leaves our server. */
  readonly key?: string;
  readonly now?: () => Date;
  /** For tests, which have no time to wait. */
  readonly wait?: Reach['wait'];
}

/** The shop system a client already sells with. */
export class CommercePlatformConnection {
  private readonly accounts = new Map<string, CommercePlatformAccount>();

  constructor(
    private readonly reach: Reach,
    private readonly standIn?: CommercePlatformInMemory,
  ) {}

  /** Every market has an account of its own there. */
  account(market: MarketConfiguration): CommercePlatformAccount {
    this.standIn?.open(market);
    const known = this.accounts.get(market.market);
    if (known) return known;
    const account = new CommercePlatformAccount(market.market, this.reach);
    this.accounts.set(market.market, account);
    return account;
  }
}

/** Reaches the shop system. Once per server is enough. */
export function createCommercePlatformConnection({
  fetch,
  key = DEMO_KEY,
  now = () => new Date(),
  wait = (milliseconds) =>
    new Promise((resolve) => setTimeout(resolve, milliseconds)),
}: CommercePlatformOptions = {}): CommercePlatformConnection {
  const standIn = fetch ? undefined : new CommercePlatformInMemory(now);
  return new CommercePlatformConnection(
    { fetch: fetch ?? standIn?.fetch ?? globalThis.fetch, key, now, wait },
    standIn,
  );
}
