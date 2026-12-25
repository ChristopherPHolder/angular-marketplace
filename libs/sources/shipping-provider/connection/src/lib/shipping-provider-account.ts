import {
  PageRequest,
  ProviderPage,
  ProviderRecords,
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

  protected headersOf() {
    return { 'X-Api-Key': this.reach.key };
  }

  protected reasonIn({ Detail }: { Detail?: string }) {
    return Detail;
  }

  protected pageIn(
    items: readonly unknown[],
    { before, ask }: PageRequest,
    { headers }: Response,
  ): ProviderPage<unknown> {
    const page = before / 25 + 1;
    const isMore = page < Number(headers.get('X-Total-Pages') ?? 1);
    return { items, next: isMore && ask(`page=${page + 1}&per_page=25`) };
  }

  protected override pauseIn({ headers }: Response): number {
    const reset = Number(headers.get('X-RateLimit-Reset')) * 1000;
    return Math.max(0, reset - this.reach.now().getTime());
  }
}
