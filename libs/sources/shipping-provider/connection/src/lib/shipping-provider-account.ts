import {
  PageRequest,
  Pause,
  ProviderPage,
  ProviderRecords,
  ProviderResponse,
} from '@marketplace/core/sources/util';
import type {
  ShippingProviderInputs,
  ShippingProviderRecords,
} from './shipping-provider-records';

/**
 * Counts pages from one and says in the headers how many there are. Weighs in grams.
 * Whoever asks too often is told the second it may go on.
 */
export class ShippingProviderAccount extends ProviderRecords<
  ShippingProviderRecords,
  ShippingProviderInputs
> {
  readonly provider = 'shipping provider';
  protected readonly address = 'https://shipping.invalid/rest/2';
  protected readonly firstPage = 'page=1&per_page=25';

  protected headersOf(key: string) {
    return { 'X-Api-Key': key };
  }

  protected reasonIn({ Detail }: { Detail?: string }) {
    return Detail;
  }

  protected pageIn(
    items: readonly unknown[],
    { before, ask }: PageRequest,
    { headers }: ProviderResponse,
  ): ProviderPage<unknown> {
    const page = before / 25 + 1;
    const isMore = page < Number(headers['x-total-pages'] ?? 1);
    return { items, next: isMore && ask(`page=${page + 1}&per_page=25`) };
  }

  protected override pauseIn(
    { headers }: ProviderResponse,
    { now }: Pause,
  ): number {
    const reset = Number(headers['x-ratelimit-reset'] ?? 0) * 1000;
    return Math.max(0, reset - now);
  }
}
