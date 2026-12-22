/** One of a few answers. The label is in English, for the `text` pipe. */
export interface OfferOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type OfferStatus =
  | 'open'
  | 'countered'
  | 'accepted'
  | 'paid'
  | 'declined'
  | 'withdrawn'
  | 'expired';

/** In the order things usually go. */
export const OFFER_STATUSES: readonly OfferOption<OfferStatus>[] = [
  { value: 'open', label: 'Waiting for an answer', tone: 'warning' },
  { value: 'countered', label: 'Counter-offer', tone: 'primary' },
  { value: 'accepted', label: 'Accepted', tone: 'success' },
  { value: 'paid', label: 'Paid', tone: 'success' },
  { value: 'declined', label: 'Declined', tone: 'danger' },
  { value: 'withdrawn', label: 'Withdrawn', tone: 'neutral' },
  { value: 'expired', label: 'Expired', tone: 'neutral' },
];

/** How to show an answer: `offerOption(OFFER_STATUSES, offer.status)`. */
export function offerOption<Value extends string>(
  options: readonly OfferOption<Value>[],
  value: Value,
): OfferOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
