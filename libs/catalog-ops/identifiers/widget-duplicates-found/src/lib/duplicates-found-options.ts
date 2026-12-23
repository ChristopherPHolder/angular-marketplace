/** What a market can choose about this widget. */
export interface DuplicatesFoundOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DUPLICATES_FOUND_DEFAULTS: DuplicatesFoundOptions = {
  title: 'Possible duplicates',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDuplicatesFoundOptions(
  options: Partial<DuplicatesFoundOptions> = {},
): DuplicatesFoundOptions {
  const chosen = { ...DUPLICATES_FOUND_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
