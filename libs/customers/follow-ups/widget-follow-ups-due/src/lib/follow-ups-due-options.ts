/** What a market can choose about this widget. */
export interface FollowUpsDueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FOLLOW_UPS_DUE_DEFAULTS: FollowUpsDueOptions = {
  title: 'Follow-ups due',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFollowUpsDueOptions(
  options: Partial<FollowUpsDueOptions> = {},
): FollowUpsDueOptions {
  const chosen = { ...FOLLOW_UPS_DUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
