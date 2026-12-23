/** What a market can choose about this widget. */
export interface LastCountOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LAST_COUNT_DEFAULTS: LastCountOptions = {
  title: 'Counted recently',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLastCountOptions(
  options: Partial<LastCountOptions> = {},
): LastCountOptions {
  const chosen = { ...LAST_COUNT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
