/** What a market can choose about this widget. */
export interface SurchargesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SURCHARGES_DEFAULTS: SurchargesOptions = {
  title: 'Surcharges by zone',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSurchargesOptions(
  options: Partial<SurchargesOptions> = {},
): SurchargesOptions {
  const chosen = { ...SURCHARGES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
