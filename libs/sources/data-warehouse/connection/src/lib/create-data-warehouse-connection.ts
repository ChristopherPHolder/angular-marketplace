import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Reach, DataWarehouseAccount } from './data-warehouse-account';
import { DEMO_KEY, DataWarehouseInMemory } from './data-warehouse-in-memory';

export interface DataWarehouseOptions {
  /** How to reach the real one. Without it, a stand-in answers from memory. */
  readonly fetch?: typeof globalThis.fetch;
  /** The secret key. It never leaves our server. */
  readonly key?: string;
  readonly now?: () => Date;
  /** For tests, which have no time to wait. */
  readonly wait?: Reach['wait'];
}

/** Counts what happened, over years and across everything a client runs. */
export class DataWarehouseConnection {
  private readonly accounts = new Map<string, DataWarehouseAccount>();

  constructor(
    private readonly reach: Reach,
    private readonly standIn?: DataWarehouseInMemory,
  ) {}

  /** Every market has an account of its own there. */
  account(market: MarketConfiguration): DataWarehouseAccount {
    this.standIn?.open(market);
    const known = this.accounts.get(market.market);
    if (known) return known;
    const account = new DataWarehouseAccount(market.market, this.reach);
    this.accounts.set(market.market, account);
    return account;
  }
}

/** Reaches the data warehouse. Once per server is enough. */
export function createDataWarehouseConnection({
  fetch,
  key = DEMO_KEY,
  now = () => new Date(),
  wait = (milliseconds) =>
    new Promise((resolve) => setTimeout(resolve, milliseconds)),
}: DataWarehouseOptions = {}): DataWarehouseConnection {
  const standIn = fetch ? undefined : new DataWarehouseInMemory(now);
  return new DataWarehouseConnection(
    { fetch: fetch ?? standIn?.fetch ?? globalThis.fetch, key, now, wait },
    standIn,
  );
}
