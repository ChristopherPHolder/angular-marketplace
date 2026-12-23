/** One line in the studio. */
export interface NextFilingRecord {
  readonly country: string;
  readonly period: string;
  readonly due: string;
}

/** What a market can choose about this widget. */
export interface NextFilingOptions {
  readonly title: string;
  readonly rows: readonly NextFilingRecord[];
}

export const NEXT_FILING_DEFAULTS: NextFilingOptions = {
  title: 'Next filings',
  rows: [
    {
      country: 'Germany',
      period: 'November',
      due: '10 January',
    },
    {
      country: 'France',
      period: 'November',
      due: '19 January',
    },
    {
      country: 'Austria',
      period: 'Last quarter',
      due: '15 February',
    },
  ],
};

/** Fills the gaps. */
export function readNextFilingOptions(
  options: Partial<NextFilingOptions> = {},
): NextFilingOptions {
  return { ...NEXT_FILING_DEFAULTS, ...options };
}
