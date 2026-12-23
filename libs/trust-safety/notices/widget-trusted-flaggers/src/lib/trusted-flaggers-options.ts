/** One line in the studio. */
export interface TrustedFlaggersPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface TrustedFlaggersOptions {
  readonly title: string;
  readonly rows: readonly TrustedFlaggersPoint[];
}

export const TRUSTED_FLAGGERS_DEFAULTS: TrustedFlaggersOptions = {
  title: 'Trusted flaggers',
  rows: [
    {
      label: 'Consumer protection centre',
      value: 84,
    },
    {
      label: 'Rights holders group',
      value: 61,
    },
    {
      label: 'Child safety hotline',
      value: 37,
    },
    {
      label: 'Trade association',
      value: 22,
    },
  ],
};

/** Fills the gaps. */
export function readTrustedFlaggersOptions(
  options: Partial<TrustedFlaggersOptions> = {},
): TrustedFlaggersOptions {
  return { ...TRUSTED_FLAGGERS_DEFAULTS, ...options };
}
