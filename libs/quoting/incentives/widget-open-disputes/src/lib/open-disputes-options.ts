/** What a market can choose about this widget. */
export interface OpenDisputesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OPEN_DISPUTES_DEFAULTS: OpenDisputesOptions = {
  title: 'Held payments',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOpenDisputesOptions(
  options: Partial<OpenDisputesOptions> = {},
): OpenDisputesOptions {
  const chosen = { ...OPEN_DISPUTES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
