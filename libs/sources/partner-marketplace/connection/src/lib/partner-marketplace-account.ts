import { ApiError } from '@marketplace/core/api/util';
import {
  PageRequest,
  ProviderPage,
  ProviderRecords,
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
  private token?: Promise<string>;

  protected async headersOf() {
    return { Authorization: `Bearer ${await this.signIn()}` };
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

  protected override canAskAgain({ status }: Response): boolean {
    if (status !== 401) return false;
    this.token = undefined;
    return true;
  }

  /** Several requests at once share one token. */
  private signIn(): Promise<string> {
    this.token ??= this.requestToken().catch((error: unknown) => {
      this.token = undefined;
      throw error;
    });
    return this.token;
  }

  private async requestToken(): Promise<string> {
    const response = await this.reachOut('/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        clientId: this.market,
        clientSecret: this.reach.key,
      }),
    });
    if (!response.ok)
      throw new ApiError(502, 'The partner marketplace doesn’t know our key');
    const { accessToken } = (await response.json()) as { accessToken: string };
    return accessToken;
  }
}
