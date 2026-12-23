/** What a market can choose about this widget. */
export interface NextReportOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_REPORT_DEFAULTS: NextReportOptions = {
  title: 'Next report date',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextReportOptions(
  options: Partial<NextReportOptions> = {},
): NextReportOptions {
  return { ...NEXT_REPORT_DEFAULTS, ...options };
}
