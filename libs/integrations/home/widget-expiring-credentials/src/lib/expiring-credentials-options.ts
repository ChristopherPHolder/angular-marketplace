/** One line in the studio. */
export interface ExpiringCredentialsRecord {
  readonly system: string;
  readonly what: string;
  readonly expires: string;
}

/** What a market can choose about this widget. */
export interface ExpiringCredentialsOptions {
  readonly title: string;
  readonly rows: readonly ExpiringCredentialsRecord[];
}

export const EXPIRING_CREDENTIALS_DEFAULTS: ExpiringCredentialsOptions = {
  title: 'Expiring credentials',
  rows: [
    {
      system: 'Accounting',
      what: 'Access token',
      expires: '4 January',
    },
    {
      system: 'Carrier',
      what: 'Certificate',
      expires: '18 January',
    },
    {
      system: 'Warehouse',
      what: 'Password',
      expires: '2 February',
    },
  ],
};

/** Fills the gaps. */
export function readExpiringCredentialsOptions(
  options: Partial<ExpiringCredentialsOptions> = {},
): ExpiringCredentialsOptions {
  return { ...EXPIRING_CREDENTIALS_DEFAULTS, ...options };
}
