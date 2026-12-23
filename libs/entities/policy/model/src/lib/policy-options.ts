/** One of a few answers. The label is in English, for the `text` pipe. */
export interface PolicyOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type PolicyStatus = 'draft' | 'review' | 'published' | 'retired';

/** In the order things usually go. */
export const POLICY_STATUSES: readonly PolicyOption<PolicyStatus>[] = [
  { value: 'draft', label: 'Draft', tone: 'neutral' },
  { value: 'review', label: 'In review', tone: 'warning' },
  { value: 'published', label: 'Published', tone: 'success' },
  { value: 'retired', label: 'Retired', tone: 'neutral' },
];

export type PolicyArea = 'selling' | 'buying' | 'security' | 'people';

export const POLICY_AREA_OPTIONS: readonly PolicyOption<PolicyArea>[] = [
  { value: 'selling', label: 'Selling', tone: 'primary' },
  { value: 'buying', label: 'Buying', tone: 'neutral' },
  { value: 'security', label: 'Security', tone: 'warning' },
  { value: 'people', label: 'People', tone: 'success' },
];

/** How to show an answer: `policyOption(POLICY_STATUSES, policy.status)`. */
export function policyOption<Value extends string>(
  options: readonly PolicyOption<Value>[],
  value: Value,
): PolicyOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
