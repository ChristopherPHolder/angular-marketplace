import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Reach, MessageProviderAccount } from './message-provider-account';
import {
  DEMO_KEY,
  MessageProviderInMemory,
} from './message-provider-in-memory';

export interface MessageProviderOptions {
  /** How to reach the real one. Without it, a stand-in answers from memory. */
  readonly fetch?: typeof globalThis.fetch;
  /** The secret key. It never leaves our server. */
  readonly key?: string;
  readonly now?: () => Date;
  /** For tests, which have no time to wait. */
  readonly wait?: Reach['wait'];
}

/** Whoever sends our emails, text messages and pushes. Every market has an account there. */
export class MessageProviderConnection {
  private readonly accounts = new Map<string, MessageProviderAccount>();

  constructor(
    private readonly reach: Reach,
    private readonly standIn?: MessageProviderInMemory,
  ) {}

  account(market: MarketConfiguration): MessageProviderAccount {
    this.standIn?.open(market);
    const known = this.accounts.get(market.market);
    if (known) return known;
    const account = new MessageProviderAccount(market.market, this.reach);
    this.accounts.set(market.market, account);
    return account;
  }
}

/** Reaches the message provider. Once per server is enough. */
export function createMessageProviderConnection({
  fetch,
  key = DEMO_KEY,
  now = () => new Date(),
  wait = (milliseconds) =>
    new Promise((resolve) => setTimeout(resolve, milliseconds)),
}: MessageProviderOptions = {}): MessageProviderConnection {
  const standIn = fetch ? undefined : new MessageProviderInMemory(now);
  return new MessageProviderConnection(
    { fetch: fetch ?? standIn?.fetch ?? globalThis.fetch, key, now, wait },
    standIn,
  );
}
