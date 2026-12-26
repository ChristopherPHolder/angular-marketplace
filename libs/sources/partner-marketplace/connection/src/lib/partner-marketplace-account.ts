import { Effect, Semaphore } from 'effect';
import { HttpClientRequest } from 'effect/http';
import {
  PageRequest,
  ProviderPage,
  ProviderRecords,
  ProviderResponse,
  SourceError,
  SourceUnavailable,
} from '@marketplace/core/sources/util';
import type {
  PartnerMarketplaceInputs,
  PartnerMarketplaceRecords,
} from './partner-marketplace-records';

interface Listed {
  readonly results: readonly unknown[];
  readonly total: number;
}

/**
 * Our key only buys a token, and a token is good for an hour. When one runs out in the
 * middle of something, a new one is fetched and nobody notices.
 */
export class PartnerMarketplaceAccount extends ProviderRecords<
  PartnerMarketplaceRecords,
  PartnerMarketplaceInputs
> {
  readonly provider = 'partner marketplace';
  protected readonly address = 'https://partner.invalid/v2';
  protected readonly firstPage = 'limit=60&offset=0';
  private token?: string;
  private readonly oneByOne = Semaphore.makeUnsafe(1);

  protected headersOf(token: string) {
    return { Authorization: `Bearer ${token}` };
  }

  protected reasonIn({ errorDescription }: { errorDescription?: string }) {
    return errorDescription;
  }

  protected pageIn(
    { results: items, total }: Listed,
    { before, ask }: PageRequest,
  ): ProviderPage<unknown> {
    const count = before + items.length;
    // An empty page is the end, whatever the total says.
    const isMore = items.length > 0 && count < total;
    return { items, next: isMore && ask(`limit=60&offset=${count}`) };
  }

  protected override canAskAgain({ status }: ProviderResponse): boolean {
    if (status !== 401) return false;
    this.token = undefined;
    return true;
  }

  /** Several requests at once share one token. */
  protected override credential(): Effect.Effect<string, SourceError> {
    return this.oneByOne.withPermit(
      Effect.suspend(() =>
        this.token === undefined
          ? Effect.tap(this.requestToken(), (token) =>
              Effect.sync(() => {
                this.token = token;
              }),
            )
          : Effect.succeed(this.token),
      ),
    );
  }

  private readonly requestToken = Effect.fnUntraced(function* (
    this: PartnerMarketplaceAccount,
  ): Effect.fn.Return<string, SourceError> {
    const response = yield* this.reachOut(
      HttpClientRequest.bodyJsonUnsafe(
        HttpClientRequest.post(`${this.address}/token`),
        { clientId: this.market, clientSecret: this.key },
      ),
    );
    if (!this.isFine(response)) {
      return yield* new SourceUnavailable({
        message: 'The partner marketplace doesn’t know our key',
        status: response.status,
      });
    }
    return (yield* this.read<{ readonly accessToken: string }>(response))
      .accessToken;
  });
}
