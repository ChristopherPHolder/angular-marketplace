/** What a market can choose about this widget. */
export interface ExpiringOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXPIRING_DEFAULTS: ExpiringOptions = {
  title: 'Next guarantee to expire',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readExpiringOptions(
  options: Partial<ExpiringOptions> = {},
): ExpiringOptions {
  return { ...EXPIRING_DEFAULTS, ...options };
}
