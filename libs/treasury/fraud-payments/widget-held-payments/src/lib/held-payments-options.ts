/** What a market can choose about this widget. */
export interface HeldPaymentsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const HELD_PAYMENTS_DEFAULTS: HeldPaymentsOptions = {
  title: 'Held payments',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readHeldPaymentsOptions(
  options: Partial<HeldPaymentsOptions> = {},
): HeldPaymentsOptions {
  const chosen = { ...HELD_PAYMENTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
