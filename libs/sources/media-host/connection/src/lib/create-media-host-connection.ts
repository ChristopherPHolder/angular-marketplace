import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Reach, MediaHostAccount } from './media-host-account';
import { DEMO_KEY, MediaHostInMemory } from './media-host-in-memory';

export interface MediaHostOptions {
  /** How to reach the real one. Without it, a stand-in answers from memory. */
  readonly fetch?: typeof globalThis.fetch;
  /** The secret key. It never leaves our server. */
  readonly key?: string;
  readonly now?: () => Date;
  /** For tests, which have no time to wait. */
  readonly wait?: Reach['wait'];
}

/** Stores what people upload, and shows it in every size. */
export class MediaHostConnection {
  private readonly accounts = new Map<string, MediaHostAccount>();

  constructor(
    private readonly reach: Reach,
    private readonly standIn?: MediaHostInMemory,
  ) {}

  /** Every market has an account of its own there. */
  account(market: MarketConfiguration): MediaHostAccount {
    this.standIn?.open(market);
    const known = this.accounts.get(market.market);
    if (known) return known;
    const account = new MediaHostAccount(market.market, this.reach);
    this.accounts.set(market.market, account);
    return account;
  }
}

/** Reaches the media host. Once per server is enough. */
export function createMediaHostConnection({
  fetch,
  key = DEMO_KEY,
  now = () => new Date(),
  wait = (milliseconds) =>
    new Promise((resolve) => setTimeout(resolve, milliseconds)),
}: MediaHostOptions = {}): MediaHostConnection {
  const standIn = fetch ? undefined : new MediaHostInMemory(now);
  return new MediaHostConnection(
    { fetch: fetch ?? standIn?.fetch ?? globalThis.fetch, key, now, wait },
    standIn,
  );
}
