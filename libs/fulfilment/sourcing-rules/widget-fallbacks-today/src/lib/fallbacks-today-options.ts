/** What a market can choose about this widget. */
export interface FallbacksTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FALLBACKS_TODAY_DEFAULTS: FallbacksTodayOptions = {
  title: 'Fallbacks',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFallbacksTodayOptions(
  options: Partial<FallbacksTodayOptions> = {},
): FallbacksTodayOptions {
  const chosen = { ...FALLBACKS_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
