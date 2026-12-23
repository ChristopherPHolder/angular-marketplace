/** One line in the studio. */
export interface ExternalSharesRecord {
  readonly report: string;
  readonly with: string;
  readonly until: string;
}

/** What a market can choose about this widget. */
export interface ExternalSharesOptions {
  readonly title: string;
  readonly rows: readonly ExternalSharesRecord[];
}

export const EXTERNAL_SHARES_DEFAULTS: ExternalSharesOptions = {
  title: 'External shares',
  rows: [
    {
      report: 'Delivery times',
      with: 'Carrier partner',
      until: 'March',
    },
    {
      report: 'Category sales',
      with: 'Trade association',
      until: 'January',
    },
  ],
};

/** Fills the gaps. */
export function readExternalSharesOptions(
  options: Partial<ExternalSharesOptions> = {},
): ExternalSharesOptions {
  return { ...EXTERNAL_SHARES_DEFAULTS, ...options };
}
