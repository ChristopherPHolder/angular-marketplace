/** One of a few answers. The label is in English, for the `text` pipe. */
export interface AuctionSaleOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type AuctionSaleStatus =
  | 'planned'
  | 'open'
  | 'closed'
  | 'settled'
  | 'cancelled';

/** In the order things usually go. */
export const AUCTION_SALE_STATUSES: readonly AuctionSaleOption<AuctionSaleStatus>[] =
  [
    { value: 'planned', label: 'Planned', tone: 'neutral' },
    { value: 'open', label: 'Open for bids', tone: 'success' },
    { value: 'closed', label: 'Closed', tone: 'primary' },
    { value: 'settled', label: 'Settled', tone: 'neutral' },
    { value: 'cancelled', label: 'Cancelled', tone: 'danger' },
  ];

export type AuctionSaleKind = 'online' | 'room' | 'both';

export const AUCTION_SALE_KIND_OPTIONS: readonly AuctionSaleOption<AuctionSaleKind>[] =
  [
    { value: 'online', label: 'Online', tone: 'primary' },
    { value: 'room', label: 'In the room', tone: 'neutral' },
    { value: 'both', label: 'Room and online', tone: 'success' },
  ];

/** How to show an answer: `auctionSaleOption(AUCTION_SALE_STATUSES, auctionSale.status)`. */
export function auctionSaleOption<Value extends string>(
  options: readonly AuctionSaleOption<Value>[],
  value: Value,
): AuctionSaleOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
