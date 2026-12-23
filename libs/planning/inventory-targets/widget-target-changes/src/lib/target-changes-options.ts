/** What a market can choose about this widget. */
export interface TargetChangesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TARGET_CHANGES_DEFAULTS: TargetChangesOptions = {
  title: 'Target changes',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTargetChangesOptions(
  options: Partial<TargetChangesOptions> = {},
): TargetChangesOptions {
  const chosen = { ...TARGET_CHANGES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
