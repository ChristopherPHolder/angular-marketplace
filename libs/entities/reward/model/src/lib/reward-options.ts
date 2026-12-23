/** One of a few answers. The label is in English, for the `text` pipe. */
export interface RewardOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type RewardStatus = 'draft' | 'offered' | 'paused' | 'gone';

/** In the order things usually go. */
export const REWARD_STATUSES: readonly RewardOption<RewardStatus>[] = [
  { value: 'draft', label: 'Draft', tone: 'neutral' },
  { value: 'offered', label: 'On offer', tone: 'success' },
  { value: 'paused', label: 'Paused', tone: 'warning' },
  { value: 'gone', label: 'Gone', tone: 'neutral' },
];

export type RewardKind = 'voucher' | 'service' | 'goods';

export const REWARD_KIND_OPTIONS: readonly RewardOption<RewardKind>[] = [
  { value: 'voucher', label: 'Voucher', tone: 'primary' },
  { value: 'service', label: 'Service', tone: 'neutral' },
  { value: 'goods', label: 'Goods', tone: 'success' },
];

/** How to show an answer: `rewardOption(REWARD_STATUSES, reward.status)`. */
export function rewardOption<Value extends string>(
  options: readonly RewardOption<Value>[],
  value: Value,
): RewardOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
