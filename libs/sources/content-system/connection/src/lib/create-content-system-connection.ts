import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Reach, ContentSystemAccount } from './content-system-account';
import { DEMO_KEY, ContentSystemInMemory } from './content-system-in-memory';

export interface ContentSystemOptions {
  /** How to reach the real one. Without it, a stand-in answers from memory. */
  readonly fetch?: typeof globalThis.fetch;
  /** The secret key. It never leaves our server. */
  readonly key?: string;
  readonly now?: () => Date;
  /** For tests, which have no time to wait. */
  readonly wait?: Reach['wait'];
}

/** Where editors write guides, put collections together and translate the app. */
export class ContentSystemConnection {
  private readonly accounts = new Map<string, ContentSystemAccount>();

  constructor(
    private readonly reach: Reach,
    private readonly standIn?: ContentSystemInMemory,
  ) {}

  /** Every market has an account of its own there. */
  account(market: MarketConfiguration): ContentSystemAccount {
    this.standIn?.open(market);
    const known = this.accounts.get(market.market);
    if (known) return known;
    const account = new ContentSystemAccount(market.market, this.reach);
    this.accounts.set(market.market, account);
    return account;
  }
}

/** Reaches the content system. Once per server is enough. */
export function createContentSystemConnection({
  fetch,
  key = DEMO_KEY,
  now = () => new Date(),
  wait = (milliseconds) =>
    new Promise((resolve) => setTimeout(resolve, milliseconds)),
}: ContentSystemOptions = {}): ContentSystemConnection {
  const standIn = fetch ? undefined : new ContentSystemInMemory(now);
  return new ContentSystemConnection(
    { fetch: fetch ?? standIn?.fetch ?? globalThis.fetch, key, now, wait },
    standIn,
  );
}
