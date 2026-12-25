import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { Reach } from './provider-account';

/** How to reach a provider, or nothing at all for the stand-in. */
export interface ProviderOptions extends Partial<Reach> {
  /** How to reach the real one. Without it, a stand-in answers from memory. */
  readonly fetch?: Reach['fetch'];
}

/** Answers instead of a provider as long as a client has none. */
export interface ProviderStandIn {
  readonly key: string;
  readonly fetch: Reach['fetch'];
  /** Fills in what a market sells. Asking twice changes nothing. */
  open(market: MarketConfiguration): void;
}

/** A provider, with an account for every market. */
export class ProviderConnection<Account> {
  private readonly accounts = new Map<string, Account>();

  constructor(
    private readonly openAccount: (market: MarketConfiguration) => Account,
  ) {}

  account(market: MarketConfiguration): Account {
    let account = this.accounts.get(market.market);
    if (!account) {
      account = this.openAccount(market);
      this.accounts.set(market.market, account);
    }
    return account;
  }
}

/** Reaches a provider, or its stand-in. Once per server is enough. */
export function connectProvider<Account>(
  Account: new (market: MarketConfiguration, reach: Reach) => Account,
  StandIn: new (now: () => Date) => ProviderStandIn,
  {
    fetch,
    key,
    now = () => new Date(),
    wait = (milliseconds) =>
      new Promise((resolve) => setTimeout(resolve, milliseconds)),
  }: ProviderOptions = {},
): ProviderConnection<Account> {
  const standIn = new StandIn(now);
  const reach: Reach = {
    fetch: fetch ?? standIn.fetch,
    key: key ?? standIn.key,
    now,
    wait,
  };
  return new ProviderConnection((market) => {
    if (!fetch) standIn.open(market);
    return new Account(market, reach);
  });
}
