/** One line in the studio. */
export interface PeakDatesRecord {
  readonly name: string;
  readonly days: number;
  readonly note: string;
}

/** What a market can choose about this widget. */
export interface PeakDatesOptions {
  readonly title: string;
  readonly rows: readonly PeakDatesRecord[];
}

export const PEAK_DATES_DEFAULTS: PeakDatesOptions = {
  title: 'Busy days',
  rows: [
    {
      name: 'Spring cleaning',
      days: 14,
      note: 'List early',
    },
    {
      name: 'Back to school',
      days: 21,
      note: 'Stock up',
    },
    {
      name: 'December holidays',
      days: 30,
      note: 'Set shipping deadlines',
    },
  ],
};

/** Fills the gaps. */
export function readPeakDatesOptions(
  options: Partial<PeakDatesOptions> = {},
): PeakDatesOptions {
  return { ...PEAK_DATES_DEFAULTS, ...options };
}
