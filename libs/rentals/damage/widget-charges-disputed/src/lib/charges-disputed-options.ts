/** What a market can choose about this widget. */
export interface ChargesDisputedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CHARGES_DISPUTED_DEFAULTS: ChargesDisputedOptions = {
  title: 'Disputed charges',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readChargesDisputedOptions(
  options: Partial<ChargesDisputedOptions> = {},
): ChargesDisputedOptions {
  const chosen = { ...CHARGES_DISPUTED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
