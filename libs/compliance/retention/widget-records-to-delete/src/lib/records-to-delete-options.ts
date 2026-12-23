/** What a market can choose about this widget. */
export interface RecordsToDeleteOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RECORDS_TO_DELETE_DEFAULTS: RecordsToDeleteOptions = {
  title: 'Records to delete',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRecordsToDeleteOptions(
  options: Partial<RecordsToDeleteOptions> = {},
): RecordsToDeleteOptions {
  const chosen = { ...RECORDS_TO_DELETE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
