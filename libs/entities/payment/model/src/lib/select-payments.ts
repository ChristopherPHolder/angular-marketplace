import type { ListRequest, Page } from '@marketplace/core/api/util';
import { searchWithin } from '@marketplace/core/search/util';
import type { Payment } from './payment';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_PAYMENT_SORT = '-createdAt';

/** The words one is found by. */
export function paymentWords(payment: Payment): string {
  return [
    payment.reference,
    payment.orderName,
    payment.payerName,
    payment.methodText,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, exact filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectPayments(
  payments: readonly Payment[],
  {
    text = '',
    sort = STANDARD_PAYMENT_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Payment> {
  const { items, total } = searchWithin(
    payments,
    {
      text,
      sort,
      page,
      filters: Object.fromEntries(
        Object.entries(filters).map(([name, value]) => [name, [value]]),
      ),
    },
    { text: paymentWords, values: (payment) => ({ ...payment }), pageSize },
  );
  return { items, total, page, pageSize };
}
