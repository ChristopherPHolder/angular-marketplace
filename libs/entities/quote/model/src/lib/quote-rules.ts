import type { Quote } from './quote';
import type { QuoteStatus } from './quote-options';

/** What to call one, in a list or a page title. */
export function quoteTitle(quote: Quote): string {
  return quote.title;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<QuoteStatus, readonly QuoteStatus[]>> = {
  requested: ['offered', 'declined'],
  offered: ['accepted', 'declined', 'expired'],
  accepted: [],
  declined: [],
  expired: ['requested'],
};

const OPEN: readonly QuoteStatus[] = ['requested', 'offered'];

export function nextQuoteStatuses({
  status,
}: Pick<Quote, 'status'>): readonly QuoteStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canQuoteBecome(
  { status }: Pick<Quote, 'status'>,
  next: QuoteStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isQuoteOpen({ status }: Pick<Quote, 'status'>): boolean {
  return OPEN.includes(status);
}

/** What paying monthly costs on top, or `undefined` when it is paid at once. */
export function extraCost({
  total,
  monthly,
  months,
}: Quote): number | undefined {
  if (!monthly || !months) return undefined;
  return Math.max(
    0,
    Math.round((monthly.amount * months - total.amount) * 100) / 100,
  );
}

/** The cheapest somebody can still accept. */
export function bestQuote(
  quotes: readonly Quote[],
  now = new Date(),
): Quote | undefined {
  return quotes
    .filter(
      ({ status, validUntil }) =>
        status === 'offered' && Date.parse(validUntil) > now.getTime(),
    )
    .sort((one, other) => one.total.amount - other.total.amount)[0];
}
