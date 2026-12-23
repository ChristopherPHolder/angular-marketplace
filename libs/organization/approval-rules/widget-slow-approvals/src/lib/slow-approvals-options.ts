/** What a market can choose about this widget. */
export interface SlowApprovalsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SLOW_APPROVALS_DEFAULTS: SlowApprovalsOptions = {
  title: 'Rules with many steps',
  count: 4,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSlowApprovalsOptions(
  options: Partial<SlowApprovalsOptions> = {},
): SlowApprovalsOptions {
  const chosen = { ...SLOW_APPROVALS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
