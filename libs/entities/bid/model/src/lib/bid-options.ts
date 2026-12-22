/** One of a few answers. The label is in English, for the `text` pipe. */
export interface BidOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type BidStatus = 'leading' | 'outbid' | 'won' | 'lost' | 'withdrawn';

/** In the order things usually go. */
export const BID_STATUSES: readonly BidOption<BidStatus>[] = [
  { value: 'leading', label: 'Highest bid', tone: 'success' },
  { value: 'outbid', label: 'Outbid', tone: 'warning' },
  { value: 'won', label: 'Won', tone: 'success' },
  { value: 'lost', label: 'Lost', tone: 'neutral' },
  { value: 'withdrawn', label: 'Withdrawn', tone: 'neutral' },
];

/** How to show an answer: `bidOption(BID_STATUSES, bid.status)`. */
export function bidOption<Value extends string>(
  options: readonly BidOption<Value>[],
  value: Value,
): BidOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
