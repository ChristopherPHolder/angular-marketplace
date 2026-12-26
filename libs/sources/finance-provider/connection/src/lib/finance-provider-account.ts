import {
  PageRequest,
  ProviderPage,
  ProviderRecords,
  ProviderRequest,
  ProviderResponse,
  secondsIn,
} from '@marketplace/core/sources/util';
import type {
  FinanceProviderInputs,
  FinanceProviderRecords,
} from './finance-provider-records';
import { signatureOf } from './signature';

interface Listed {
  readonly items: readonly unknown[];
  readonly nextPageToken?: string;
}

/**
 * Never sees our key: every request is signed with it instead, so nobody on the way can
 * change one. Dates have no time, and 4.5 percent is 0.045.
 */
export class FinanceProviderAccount extends ProviderRecords<
  FinanceProviderRecords,
  FinanceProviderInputs
> {
  readonly provider = 'finance provider';
  protected readonly address = 'https://finance.invalid/partner/v1';
  protected readonly firstPage = 'pageToken=';

  protected headersOf(signature: string) {
    return {
      'X-Partner': this.market,
      'X-Signature': signature,
    };
  }

  protected override credential({ method, path }: ProviderRequest) {
    return signatureOf(this.key, `${method} ${path}`);
  }

  protected reasonIn({ detail, title }: { detail?: string; title?: string }) {
    return detail ?? title;
  }

  protected pageIn(
    answer: Listed,
    { ask }: PageRequest,
  ): ProviderPage<unknown> {
    const { items, nextPageToken: next } = answer;
    return { items, next: next && ask(`pageToken=${next}`) };
  }

  protected override pauseIn(response: ProviderResponse): number {
    return secondsIn(response, 2);
  }
}
