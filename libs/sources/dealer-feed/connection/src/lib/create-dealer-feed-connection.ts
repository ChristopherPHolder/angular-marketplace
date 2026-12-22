import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Reach, DealerFeedAccount } from './dealer-feed-account';
import { DEMO_KEY, DealerFeedInMemory } from './dealer-feed-in-memory';

export interface DealerFeedOptions {
  /** How to reach the real one. Without it, a stand-in answers from memory. */
  readonly fetch?: typeof globalThis.fetch;
  /** The secret key. It never leaves our server. */
  readonly key?: string;
  readonly now?: () => Date;
  /** For tests, which have no time to wait. */
  readonly wait?: Reach['wait'];
}

/** The stock of dealers, as the file their own system writes every night. */
export class DealerFeedConnection {
  private readonly accounts = new Map<string, DealerFeedAccount>();

  constructor(
    private readonly reach: Reach,
    private readonly standIn?: DealerFeedInMemory,
  ) {}

  /** Every market has an account of its own there. */
  account(market: MarketConfiguration): DealerFeedAccount {
    this.standIn?.open(market);
    const known = this.accounts.get(market.market);
    if (known) return known;
    const account = new DealerFeedAccount(market.market, this.reach);
    this.accounts.set(market.market, account);
    return account;
  }
}

/** Reaches the dealer feed. Once per server is enough. */
export function createDealerFeedConnection({
  fetch,
  key = DEMO_KEY,
  now = () => new Date(),
  wait = (milliseconds) =>
    new Promise((resolve) => setTimeout(resolve, milliseconds)),
}: DealerFeedOptions = {}): DealerFeedConnection {
  const standIn = fetch ? undefined : new DealerFeedInMemory(now);
  return new DealerFeedConnection(
    { fetch: fetch ?? standIn?.fetch ?? globalThis.fetch, key, now, wait },
    standIn,
  );
}
