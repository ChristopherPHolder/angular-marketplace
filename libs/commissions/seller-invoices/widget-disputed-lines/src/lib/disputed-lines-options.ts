/** One line in the studio. */
export interface DisputedLinesRecord {
  readonly invoice: string;
  readonly line: string;
  readonly reason: string;
}

/** What a market can choose about this widget. */
export interface DisputedLinesOptions {
  readonly title: string;
  readonly rows: readonly DisputedLinesRecord[];
}

export const DISPUTED_LINES_DEFAULTS: DisputedLinesOptions = {
  title: 'Disputed lines',
  rows: [
    {
      invoice: 'F-2041',
      line: 'Listing fee',
      reason: 'Listed by mistake',
    },
    {
      invoice: 'F-2077',
      line: 'Commission',
      reason: 'Order was cancelled',
    },
    {
      invoice: 'F-2102',
      line: 'Promotion',
      reason: 'Never ran',
    },
  ],
};

/** Fills the gaps. */
export function readDisputedLinesOptions(
  options: Partial<DisputedLinesOptions> = {},
): DisputedLinesOptions {
  return { ...DISPUTED_LINES_DEFAULTS, ...options };
}
