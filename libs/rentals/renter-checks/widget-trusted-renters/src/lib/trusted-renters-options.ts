/** What a market can choose about this widget. */
export interface TrustedRentersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TRUSTED_RENTERS_DEFAULTS: TrustedRentersOptions = {
  title: 'Trusted renters',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTrustedRentersOptions(
  options: Partial<TrustedRentersOptions> = {},
): TrustedRentersOptions {
  const chosen = { ...TRUSTED_RENTERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
