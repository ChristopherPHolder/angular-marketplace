/** What a market can choose about this widget. */
export interface RenewingSoonOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const RENEWING_SOON_DEFAULTS: RenewingSoonOptions = {
  title: 'Next renewal',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readRenewingSoonOptions(
  options: Partial<RenewingSoonOptions> = {},
): RenewingSoonOptions {
  return { ...RENEWING_SOON_DEFAULTS, ...options };
}
