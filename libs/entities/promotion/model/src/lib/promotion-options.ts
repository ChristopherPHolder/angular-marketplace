/** One of a few answers. The label is in English, for the `text` pipe. */
export interface PromotionOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type PromotionStatus =
  | 'draft'
  | 'planned'
  | 'active'
  | 'paused'
  | 'ended';

/** In the order things usually go. */
export const PROMOTION_STATUSES: readonly PromotionOption<PromotionStatus>[] = [
  { value: 'draft', label: 'Draft', tone: 'neutral' },
  { value: 'planned', label: 'Planned', tone: 'primary' },
  { value: 'active', label: 'Active', tone: 'success' },
  { value: 'paused', label: 'Paused', tone: 'warning' },
  { value: 'ended', label: 'Ended', tone: 'neutral' },
];

export type PromotionKind =
  | 'percentage'
  | 'amount'
  | 'free-delivery'
  | 'bundle'
  | 'reward';

export const PROMOTION_KIND_OPTIONS: readonly PromotionOption<PromotionKind>[] =
  [
    { value: 'percentage', label: 'Percentage off', tone: 'primary' },
    { value: 'amount', label: 'Amount off', tone: 'neutral' },
    { value: 'free-delivery', label: 'Free delivery', tone: 'success' },
    { value: 'bundle', label: 'Bundle', tone: 'neutral' },
    { value: 'reward', label: 'Reward', tone: 'neutral' },
  ];

/** How to show an answer: `promotionOption(PROMOTION_STATUSES, promotion.status)`. */
export function promotionOption<Value extends string>(
  options: readonly PromotionOption<Value>[],
  value: Value,
): PromotionOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
