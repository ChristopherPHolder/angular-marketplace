/** What a market can choose about this widget. */
export interface UnmappedCountOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNMAPPED_COUNT_DEFAULTS: UnmappedCountOptions = {
  title: 'Mapping rules live',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readUnmappedCountOptions(
  options: Partial<UnmappedCountOptions> = {},
): UnmappedCountOptions {
  return { ...UNMAPPED_COUNT_DEFAULTS, ...options };
}
