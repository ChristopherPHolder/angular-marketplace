import {
  PageRequest,
  ProviderPage,
  ProviderRecords,
  ProviderRequest,
} from '@marketplace/core/sources/util';
import type {
  PaymentProviderInputs,
  PaymentProviderRecords,
} from './payment-provider-records';

interface Listed {
  readonly data: readonly { readonly id: string }[];
  readonly has_more: boolean;
}

/**
 * Continues after the last thing it sent, and counts amounts in cents and moments in
 * seconds. A request with a key it has seen before does nothing twice.
 */
export class PaymentProviderAccount extends ProviderRecords<
  PaymentProviderRecords,
  PaymentProviderInputs
> {
  readonly provider = 'payment provider';
  protected readonly address = 'https://payments.invalid/v1';
  protected readonly firstPage = 'limit=100';
  protected override readonly changesWith = 'POST';

  protected headersOf(key: string, { method, once }: ProviderRequest) {
    return {
      Authorization: `Basic ${btoa(`${key}:`)}`,
      ...(method !== 'GET' && { 'Idempotency-Key': once }),
    };
  }

  protected reasonIn({ error }: { error?: { message: string } }) {
    return error?.message;
  }

  protected pageIn(
    { data: items, has_more: isMore }: Listed,
    { ask }: PageRequest,
  ): ProviderPage<unknown> {
    const last = items.at(-1)?.id;
    const next = isMore && last && ask(`limit=100&starting_after=${last}`);
    return { items, next };
  }
}
