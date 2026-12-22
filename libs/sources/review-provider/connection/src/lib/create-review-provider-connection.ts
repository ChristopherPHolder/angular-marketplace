import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Reach, ReviewProviderAccount } from './review-provider-account';
import { DEMO_KEY, ReviewProviderInMemory } from './review-provider-in-memory';

export interface ReviewProviderOptions {
  /** How to reach the real one. Without it, a stand-in answers from memory. */
  readonly fetch?: typeof globalThis.fetch;
  /** The secret key. It never leaves our server. */
  readonly key?: string;
  readonly now?: () => Date;
  /** For tests, which have no time to wait. */
  readonly wait?: Reach['wait'];
}

/** Collects reviews and questions, and checks who really bought something. */
export class ReviewProviderConnection {
  private readonly accounts = new Map<string, ReviewProviderAccount>();

  constructor(
    private readonly reach: Reach,
    private readonly standIn?: ReviewProviderInMemory,
  ) {}

  /** Every market has an account of its own there. */
  account(market: MarketConfiguration): ReviewProviderAccount {
    this.standIn?.open(market);
    const known = this.accounts.get(market.market);
    if (known) return known;
    const account = new ReviewProviderAccount(market.market, this.reach);
    this.accounts.set(market.market, account);
    return account;
  }
}

/** Reaches the review provider. Once per server is enough. */
export function createReviewProviderConnection({
  fetch,
  key = DEMO_KEY,
  now = () => new Date(),
  wait = (milliseconds) =>
    new Promise((resolve) => setTimeout(resolve, milliseconds)),
}: ReviewProviderOptions = {}): ReviewProviderConnection {
  const standIn = fetch ? undefined : new ReviewProviderInMemory(now);
  return new ReviewProviderConnection(
    { fetch: fetch ?? standIn?.fetch ?? globalThis.fetch, key, now, wait },
    standIn,
  );
}
