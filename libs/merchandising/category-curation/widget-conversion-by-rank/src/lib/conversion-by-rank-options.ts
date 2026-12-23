/** What a market can choose about this widget. */
export interface ConversionByRankOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CONVERSION_BY_RANK_DEFAULTS: ConversionByRankOptions = {
  title: 'Interest by position',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readConversionByRankOptions(
  options: Partial<ConversionByRankOptions> = {},
): ConversionByRankOptions {
  return { ...CONVERSION_BY_RANK_DEFAULTS, ...options };
}
