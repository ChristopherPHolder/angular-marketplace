import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Reach, PaymentProviderAccount } from './payment-provider-account';
import {
  DEMO_KEY,
  PaymentProviderInMemory,
} from './payment-provider-in-memory';

export interface PaymentProviderOptions {
  /** How to reach the real one. Without it, a stand-in answers from memory. */
  readonly fetch?: typeof globalThis.fetch;
  /** The secret key. It never leaves our server. */
  readonly key?: string;
  readonly now?: () => Date;
  /** For tests, which have no time to wait. */
  readonly wait?: Reach['wait'];
}

/** Takes the money of buyers and passes it on to sellers. */
export class PaymentProviderConnection {
  private readonly accounts = new Map<string, PaymentProviderAccount>();

  constructor(
    private readonly reach: Reach,
    private readonly standIn?: PaymentProviderInMemory,
  ) {}

  /** Every market has an account of its own there. */
  account(market: MarketConfiguration): PaymentProviderAccount {
    this.standIn?.open(market);
    const known = this.accounts.get(market.market);
    if (known) return known;
    const account = new PaymentProviderAccount(market.market, this.reach);
    this.accounts.set(market.market, account);
    return account;
  }
}

/** Reaches the payment provider. Once per server is enough. */
export function createPaymentProviderConnection({
  fetch,
  key = DEMO_KEY,
  now = () => new Date(),
  wait = (milliseconds) =>
    new Promise((resolve) => setTimeout(resolve, milliseconds)),
}: PaymentProviderOptions = {}): PaymentProviderConnection {
  const standIn = fetch ? undefined : new PaymentProviderInMemory(now);
  return new PaymentProviderConnection(
    { fetch: fetch ?? standIn?.fetch ?? globalThis.fetch, key, now, wait },
    standIn,
  );
}
