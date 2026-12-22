import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Reach, FinanceProviderAccount } from './finance-provider-account';
import {
  DEMO_KEY,
  FinanceProviderInMemory,
} from './finance-provider-in-memory';

export interface FinanceProviderOptions {
  /** How to reach the real one. Without it, a stand-in answers from memory. */
  readonly fetch?: typeof globalThis.fetch;
  /** The secret key. It never leaves our server. */
  readonly key?: string;
  readonly now?: () => Date;
  /** For tests, which have no time to wait. */
  readonly wait?: Reach['wait'];
}

/** Offers loans and insurance to buyers, and advances to sellers. */
export class FinanceProviderConnection {
  private readonly accounts = new Map<string, FinanceProviderAccount>();

  constructor(
    private readonly reach: Reach,
    private readonly standIn?: FinanceProviderInMemory,
  ) {}

  /** Every market has an account of its own there. */
  account(market: MarketConfiguration): FinanceProviderAccount {
    this.standIn?.open(market);
    const known = this.accounts.get(market.market);
    if (known) return known;
    const account = new FinanceProviderAccount(market.market, this.reach);
    this.accounts.set(market.market, account);
    return account;
  }
}

/** Reaches the finance provider. Once per server is enough. */
export function createFinanceProviderConnection({
  fetch,
  key = DEMO_KEY,
  now = () => new Date(),
  wait = (milliseconds) =>
    new Promise((resolve) => setTimeout(resolve, milliseconds)),
}: FinanceProviderOptions = {}): FinanceProviderConnection {
  const standIn = fetch ? undefined : new FinanceProviderInMemory(now);
  return new FinanceProviderConnection(
    { fetch: fetch ?? standIn?.fetch ?? globalThis.fetch, key, now, wait },
    standIn,
  );
}
