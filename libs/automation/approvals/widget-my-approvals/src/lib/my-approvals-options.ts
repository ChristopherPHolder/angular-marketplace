/** What a market can choose about this widget. */
export interface MyApprovalsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MY_APPROVALS_DEFAULTS: MyApprovalsOptions = {
  title: 'To approve',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMyApprovalsOptions(
  options: Partial<MyApprovalsOptions> = {},
): MyApprovalsOptions {
  const chosen = { ...MY_APPROVALS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
