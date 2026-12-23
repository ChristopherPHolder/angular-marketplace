/** What a market can choose about this widget. */
export interface NearQuotaOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEAR_QUOTA_DEFAULTS: NearQuotaOptions = {
  title: 'Near their limit',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNearQuotaOptions(
  options: Partial<NearQuotaOptions> = {},
): NearQuotaOptions {
  const chosen = { ...NEAR_QUOTA_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
