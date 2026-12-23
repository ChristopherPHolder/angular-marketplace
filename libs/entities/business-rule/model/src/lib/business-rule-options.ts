/** One of a few answers. The label is in English, for the `text` pipe. */
export interface BusinessRuleOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type BusinessRuleStatus = 'draft' | 'testing' | 'live' | 'off';

/** In the order things usually go. */
export const BUSINESS_RULE_STATUSES: readonly BusinessRuleOption<BusinessRuleStatus>[] =
  [
    { value: 'draft', label: 'Draft', tone: 'neutral' },
    { value: 'testing', label: 'Being tried', tone: 'warning' },
    { value: 'live', label: 'Live', tone: 'success' },
    { value: 'off', label: 'Switched off', tone: 'neutral' },
  ];

export type BusinessRuleArea = 'pricing' | 'delivery' | 'trust' | 'rewards';

export const BUSINESS_RULE_AREA_OPTIONS: readonly BusinessRuleOption<BusinessRuleArea>[] =
  [
    { value: 'pricing', label: 'Pricing', tone: 'primary' },
    { value: 'delivery', label: 'Delivery', tone: 'neutral' },
    { value: 'trust', label: 'Trust', tone: 'warning' },
    { value: 'rewards', label: 'Rewards', tone: 'success' },
  ];

/** How to show an answer: `businessRuleOption(BUSINESS_RULE_STATUSES, businessRule.status)`. */
export function businessRuleOption<Value extends string>(
  options: readonly BusinessRuleOption<Value>[],
  value: Value,
): BusinessRuleOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
