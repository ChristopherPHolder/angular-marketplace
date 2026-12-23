/** What a market can choose about this widget. */
export interface ReportButtonOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const REPORT_BUTTON_DEFAULTS: ReportButtonOptions = {
  title: 'Report this listing',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readReportButtonOptions(
  options: Partial<ReportButtonOptions> = {},
): ReportButtonOptions {
  return { ...REPORT_BUTTON_DEFAULTS, ...options };
}
