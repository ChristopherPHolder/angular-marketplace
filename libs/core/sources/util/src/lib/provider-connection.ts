import { Context, Effect, Redacted } from 'effect';
import { FetchHttpClient, Headers, HttpClient, UrlParams } from 'effect/http';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { Reach } from './provider-account';

/** How to reach a provider, or nothing at all for the stand-in. */
export interface ProviderOptions {
  /** How to reach the real one. Without it, a stand-in answers from memory. */
  readonly fetch?: typeof globalThis.fetch;
  readonly key?: Redacted.Redacted<string>;
  /** What time it is for the stand-in. */
  readonly now?: () => Date;
}

/** Answers instead of a provider as long as a client has none. */
export interface ProviderStandIn {
  readonly key: string;
  readonly fetch: typeof globalThis.fetch;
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
  { fetch, key, now = () => new Date() }: ProviderOptions = {},
): ProviderConnection<Account> {
  const standIn = new StandIn(now);
  const reach: Reach = {
    client: clientOver(fetch ?? standIn.fetch),
    key: key ?? Redacted.make(standIn.key),
  };
  return new ProviderConnection((market) => {
    if (!fetch) standIn.open(market);
    return new Account(market, reach);
  });
}

/** Their names for a key, on top of those that are left out of traces anyway. */
const SECRETS = ['key', /^x-.*(key|token|signature)$/i];

/** Connections are made before anything runs, so their client doesn't come from a layer. */
function clientOver(fetch: typeof globalThis.fetch): HttpClient.HttpClient {
  const context = Context.make(FetchHttpClient.Fetch, fetch).pipe(
    // Which of our requests this belongs to is none of their business.
    Context.add(HttpClient.TracerPropagationEnabled, false),
    Context.add(Headers.CurrentRedactedNames, [
      'authorization',
      'cookie',
      'set-cookie',
      ...SECRETS,
    ]),
    Context.add(UrlParams.CurrentRedactedNames, SECRETS),
  );
  const client = HttpClient.HttpClient.pipe(
    Effect.provide(FetchHttpClient.layer),
    Effect.runSync,
  );
  return HttpClient.transformResponse(client, Effect.provideContext(context));
}
