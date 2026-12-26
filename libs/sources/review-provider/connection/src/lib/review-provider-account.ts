import {
  PageRequest,
  ProviderPage,
  ProviderRecords,
  ProviderResponse,
  secondsIn,
} from '@marketplace/core/sources/util';
import type {
  ReviewProviderInputs,
  ReviewProviderRecords,
} from './review-provider-records';

interface Listed {
  readonly results: readonly unknown[];
  readonly page: number;
  readonly pages: number;
}

/**
 * Gives points out of ten where we give up to five stars, and says with every page how
 * many there are.
 */
export class ReviewProviderAccount extends ProviderRecords<
  ReviewProviderRecords,
  ReviewProviderInputs
> {
  readonly provider = 'review provider';
  protected readonly address = 'https://reviews.invalid/api';
  protected readonly firstPage = 'page=1';
  protected override readonly changesWith = 'PATCH';

  protected headersOf(key: string) {
    return { Authorization: `Token ${key}` };
  }

  protected reasonIn({ message }: { message?: string }) {
    return message;
  }

  protected pageIn(
    { results: items, page, pages }: Listed,
    { ask }: PageRequest,
  ): ProviderPage<unknown> {
    return { items, next: page < pages && ask(`page=${page + 1}`) };
  }

  protected override pauseIn(response: ProviderResponse): number {
    return secondsIn(response, 5);
  }
}
