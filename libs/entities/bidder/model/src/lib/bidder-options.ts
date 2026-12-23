/** One of a few answers. The label is in English, for the `text` pipe. */
export interface BidderOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type BidderStatus = 'registered' | 'approved' | 'refused' | 'blocked';

/** In the order things usually go. */
export const BIDDER_STATUSES: readonly BidderOption<BidderStatus>[] = [
  { value: 'registered', label: 'To check', tone: 'warning' },
  { value: 'approved', label: 'May bid', tone: 'success' },
  { value: 'refused', label: 'Refused', tone: 'neutral' },
  { value: 'blocked', label: 'Blocked', tone: 'danger' },
];

export type BidderWay = 'online' | 'room' | 'phone' | 'written';

export const BIDDER_WAY_OPTIONS: readonly BidderOption<BidderWay>[] = [
  { value: 'online', label: 'Online', tone: 'primary' },
  { value: 'room', label: 'In the room', tone: 'neutral' },
  { value: 'phone', label: 'By phone', tone: 'neutral' },
  { value: 'written', label: 'In writing', tone: 'neutral' },
];

/** How to show an answer: `bidderOption(BIDDER_STATUSES, bidder.status)`. */
export function bidderOption<Value extends string>(
  options: readonly BidderOption<Value>[],
  value: Value,
): BidderOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
