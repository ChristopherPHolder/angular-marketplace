/** What a market can choose about this widget. */
export interface ImportStatusOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const IMPORT_STATUS_DEFAULTS: ImportStatusOptions = {
  title: 'Latest imports',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readImportStatusOptions(
  options: Partial<ImportStatusOptions> = {},
): ImportStatusOptions {
  const chosen = { ...IMPORT_STATUS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
