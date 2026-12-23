/** What a market can choose about this widget. */
export interface LastImportOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LAST_IMPORT_DEFAULTS: LastImportOptions = {
  title: 'Last imports',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLastImportOptions(
  options: Partial<LastImportOptions> = {},
): LastImportOptions {
  const chosen = { ...LAST_IMPORT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
