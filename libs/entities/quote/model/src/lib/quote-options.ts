/** One of a few answers. The label is in English, for the `text` pipe. */
export interface QuoteOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type QuoteStatus =
  | 'requested'
  | 'offered'
  | 'accepted'
  | 'declined'
  | 'expired';

/** In the order things usually go. */
export const QUOTE_STATUSES: readonly QuoteOption<QuoteStatus>[] = [
  { value: 'requested', label: 'Requested', tone: 'neutral' },
  { value: 'offered', label: 'Offered', tone: 'primary' },
  { value: 'accepted', label: 'Accepted', tone: 'success' },
  { value: 'declined', label: 'Declined', tone: 'danger' },
  { value: 'expired', label: 'Expired', tone: 'neutral' },
];

export type QuoteKind =
  | 'loan'
  | 'insurance'
  | 'transport'
  | 'inspection'
  | 'valuation'
  | 'paperwork';

export const QUOTE_KIND_OPTIONS: readonly QuoteOption<QuoteKind>[] = [
  { value: 'loan', label: 'Loan', tone: 'primary' },
  { value: 'insurance', label: 'Insurance', tone: 'success' },
  { value: 'transport', label: 'Transport', tone: 'neutral' },
  { value: 'inspection', label: 'Inspection', tone: 'neutral' },
  { value: 'valuation', label: 'Valuation', tone: 'neutral' },
  { value: 'paperwork', label: 'Paperwork', tone: 'neutral' },
];

/** How to show an answer: `quoteOption(QUOTE_STATUSES, quote.status)`. */
export function quoteOption<Value extends string>(
  options: readonly QuoteOption<Value>[],
  value: Value,
): QuoteOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
