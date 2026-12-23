/** What a market can choose about this widget. */
export interface ExpiringReportsOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXPIRING_REPORTS_DEFAULTS: ExpiringReportsOptions = {
  title: 'Next report to expire',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readExpiringReportsOptions(
  options: Partial<ExpiringReportsOptions> = {},
): ExpiringReportsOptions {
  return { ...EXPIRING_REPORTS_DEFAULTS, ...options };
}
