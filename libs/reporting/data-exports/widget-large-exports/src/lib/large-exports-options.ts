/** One line in the studio. */
export interface LargeExportsRecord {
  readonly export: string;
  readonly size: string;
  readonly took: string;
}

/** What a market can choose about this widget. */
export interface LargeExportsOptions {
  readonly title: string;
  readonly rows: readonly LargeExportsRecord[];
}

export const LARGE_EXPORTS_DEFAULTS: LargeExportsOptions = {
  title: 'Large exports',
  rows: [
    {
      export: 'All orders of the year',
      size: '1.8 GB',
      took: '14 minutes',
    },
    {
      export: 'Listing history',
      size: '920 MB',
      took: '8 minutes',
    },
    {
      export: 'Ledger',
      size: '410 MB',
      took: '3 minutes',
    },
  ],
};

/** Fills the gaps. */
export function readLargeExportsOptions(
  options: Partial<LargeExportsOptions> = {},
): LargeExportsOptions {
  return { ...LARGE_EXPORTS_DEFAULTS, ...options };
}
