import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Reach, SearchEngineAccount } from './search-engine-account';
import { DEMO_KEY, SearchEngineInMemory } from './search-engine-in-memory';

export interface SearchEngineOptions {
  /** How to reach the real one. Without it, a stand-in answers from memory. */
  readonly fetch?: typeof globalThis.fetch;
  /** The key that may also change what is in the index. It never leaves our server. */
  readonly key?: string;
  readonly now?: () => Date;
  /** For tests, which have no time to wait. */
  readonly wait?: Reach['wait'];
}

/** A search index somebody else runs. Every market has one of its own there. */
export class SearchEngineConnection {
  private readonly accounts = new Map<string, SearchEngineAccount>();

  constructor(
    private readonly reach: Reach,
    private readonly standIn?: SearchEngineInMemory,
  ) {}

  account(market: MarketConfiguration): SearchEngineAccount {
    this.standIn?.open(market);
    const known = this.accounts.get(market.market);
    if (known) return known;
    const account = new SearchEngineAccount(market, this.reach);
    this.accounts.set(market.market, account);
    return account;
  }
}

/** Reaches the search engine. Once per server is enough. */
export function createSearchEngineConnection({
  fetch,
  key = DEMO_KEY,
  now = () => new Date(),
  wait = (milliseconds) =>
    new Promise((resolve) => setTimeout(resolve, milliseconds)),
}: SearchEngineOptions = {}): SearchEngineConnection {
  const standIn = fetch ? undefined : new SearchEngineInMemory(now);
  return new SearchEngineConnection(
    { fetch: fetch ?? standIn?.fetch ?? globalThis.fetch, key, wait },
    standIn,
  );
}
