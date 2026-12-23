/** What a market can choose about this widget. */
export interface WhoCanSeeOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WHO_CAN_SEE_DEFAULTS: WhoCanSeeOptions = {
  title: 'Who can see',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWhoCanSeeOptions(
  options: Partial<WhoCanSeeOptions> = {},
): WhoCanSeeOptions {
  const chosen = { ...WHO_CAN_SEE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
