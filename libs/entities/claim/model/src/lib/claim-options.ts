/** One of a few answers. The label is in English, for the `text` pipe. */
export interface ClaimOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type ClaimStatus =
  | 'open'
  | 'waiting-for-seller'
  | 'waiting-for-buyer'
  | 'escalated'
  | 'decided'
  | 'withdrawn';

/** In the order things usually go. */
export const CLAIM_STATUSES: readonly ClaimOption<ClaimStatus>[] = [
  { value: 'open', label: 'Open', tone: 'warning' },
  {
    value: 'waiting-for-seller',
    label: 'Waiting for the seller',
    tone: 'warning',
  },
  {
    value: 'waiting-for-buyer',
    label: 'Waiting for the buyer',
    tone: 'warning',
  },
  { value: 'escalated', label: 'We are looking into it', tone: 'danger' },
  { value: 'decided', label: 'Decided', tone: 'success' },
  { value: 'withdrawn', label: 'Withdrawn', tone: 'neutral' },
];

export type ClaimReason =
  | 'not-arrived'
  | 'not-as-described'
  | 'damaged'
  | 'changed-mind'
  | 'unknown-payment';

export const CLAIM_REASON_OPTIONS: readonly ClaimOption<ClaimReason>[] = [
  { value: 'not-arrived', label: 'Not arrived', tone: 'warning' },
  { value: 'not-as-described', label: 'Not as described', tone: 'neutral' },
  { value: 'damaged', label: 'Damaged', tone: 'danger' },
  { value: 'changed-mind', label: 'Changed their mind', tone: 'neutral' },
  { value: 'unknown-payment', label: 'Unknown payment', tone: 'danger' },
];

export type ClaimWish = 'refund' | 'partial-refund' | 'replacement' | 'repair';

export const CLAIM_WISH_OPTIONS: readonly ClaimOption<ClaimWish>[] = [
  { value: 'refund', label: 'Money back', tone: 'neutral' },
  { value: 'partial-refund', label: 'Part of the money', tone: 'neutral' },
  { value: 'replacement', label: 'Another one', tone: 'neutral' },
  { value: 'repair', label: 'Repair', tone: 'neutral' },
];

/** How to show an answer: `claimOption(CLAIM_STATUSES, claim.status)`. */
export function claimOption<Value extends string>(
  options: readonly ClaimOption<Value>[],
  value: Value,
): ClaimOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
