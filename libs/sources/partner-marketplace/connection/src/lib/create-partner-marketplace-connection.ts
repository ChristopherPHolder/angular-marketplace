import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Reach,
  PartnerMarketplaceAccount,
} from './partner-marketplace-account';
import {
  DEMO_KEY,
  PartnerMarketplaceInMemory,
} from './partner-marketplace-in-memory';

export interface PartnerMarketplaceOptions {
  /** How to reach the real one. Without it, a stand-in answers from memory. */
  readonly fetch?: typeof globalThis.fetch;
  /** The secret key. It never leaves our server. */
  readonly key?: string;
  readonly now?: () => Date;
  /** For tests, which have no time to wait. */
  readonly wait?: Reach['wait'];
}

/** Another marketplace that shares its listings, sellers and offers with ours. */
export class PartnerMarketplaceConnection {
  private readonly accounts = new Map<string, PartnerMarketplaceAccount>();

  constructor(
    private readonly reach: Reach,
    private readonly standIn?: PartnerMarketplaceInMemory,
  ) {}

  /** Every market has an account of its own there. */
  account(market: MarketConfiguration): PartnerMarketplaceAccount {
    this.standIn?.open(market);
    const known = this.accounts.get(market.market);
    if (known) return known;
    const account = new PartnerMarketplaceAccount(market.market, this.reach);
    this.accounts.set(market.market, account);
    return account;
  }
}

/** Reaches the partner marketplace. Once per server is enough. */
export function createPartnerMarketplaceConnection({
  fetch,
  key = DEMO_KEY,
  now = () => new Date(),
  wait = (milliseconds) =>
    new Promise((resolve) => setTimeout(resolve, milliseconds)),
}: PartnerMarketplaceOptions = {}): PartnerMarketplaceConnection {
  const standIn = fetch ? undefined : new PartnerMarketplaceInMemory(now);
  return new PartnerMarketplaceConnection(
    { fetch: fetch ?? standIn?.fetch ?? globalThis.fetch, key, now, wait },
    standIn,
  );
}
