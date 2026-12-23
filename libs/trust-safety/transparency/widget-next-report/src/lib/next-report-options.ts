/** What a market can choose about this widget. */
export interface NextReportOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_REPORT_DEFAULTS: NextReportOptions = {
  title: 'Next transparency report',
  link: 'Open the report',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextReportOptions(
  options: Partial<NextReportOptions> = {},
): NextReportOptions {
  return { ...NEXT_REPORT_DEFAULTS, ...options };
}
