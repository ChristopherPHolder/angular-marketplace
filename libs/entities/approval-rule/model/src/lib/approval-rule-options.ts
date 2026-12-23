/** One of a few answers. The label is in English, for the `text` pipe. */
export interface ApprovalRuleOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type ApprovalRuleStatus = 'draft' | 'active' | 'paused';

/** In the order things usually go. */
export const APPROVAL_RULE_STATUSES: readonly ApprovalRuleOption<ApprovalRuleStatus>[] =
  [
    { value: 'draft', label: 'Draft', tone: 'neutral' },
    { value: 'active', label: 'In force', tone: 'success' },
    { value: 'paused', label: 'Paused', tone: 'warning' },
  ];

export type ApprovalRuleSubject = 'order' | 'purchase' | 'discount' | 'payment';

export const APPROVAL_RULE_SUBJECT_OPTIONS: readonly ApprovalRuleOption<ApprovalRuleSubject>[] =
  [
    { value: 'order', label: 'Orders', tone: 'primary' },
    { value: 'purchase', label: 'Purchases', tone: 'neutral' },
    { value: 'discount', label: 'Discounts', tone: 'warning' },
    { value: 'payment', label: 'Payments', tone: 'success' },
  ];

/** How to show an answer: `approvalRuleOption(APPROVAL_RULE_STATUSES, approvalRule.status)`. */
export function approvalRuleOption<Value extends string>(
  options: readonly ApprovalRuleOption<Value>[],
  value: Value,
): ApprovalRuleOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
