/** One of a few answers. The label is in English, for the `text` pipe. */
export interface SellerOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type SellerStatus = 'pending' | 'active' | 'away' | 'blocked' | 'closed';

/** In the order things usually go. */
export const SELLER_STATUSES: readonly SellerOption<SellerStatus>[] = [
  { value: 'pending', label: 'Waiting for approval', tone: 'warning' },
  { value: 'active', label: 'Active', tone: 'success' },
  { value: 'away', label: 'Away', tone: 'neutral' },
  { value: 'blocked', label: 'Blocked', tone: 'danger' },
  { value: 'closed', label: 'Closed', tone: 'neutral' },
];

export type SellerKind = 'private' | 'professional';

export const SELLER_KIND_OPTIONS: readonly SellerOption<SellerKind>[] = [
  { value: 'private', label: 'Private', tone: 'neutral' },
  { value: 'professional', label: 'Professional', tone: 'primary' },
];

/** How to show an answer: `sellerOption(SELLER_STATUSES, seller.status)`. */
export function sellerOption<Value extends string>(
  options: readonly SellerOption<Value>[],
  value: Value,
): SellerOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
