/** One line in the studio. */
export interface SensitiveColumnsThing {
  readonly name: string;
  readonly there: boolean;
}

/** What a market can choose about this widget. */
export interface SensitiveColumnsOptions {
  readonly title: string;
  readonly rows: readonly SensitiveColumnsThing[];
}

export const SENSITIVE_COLUMNS_DEFAULTS: SensitiveColumnsOptions = {
  title: 'Sensitive columns',
  rows: [
    {
      name: 'Email address',
      there: true,
    },
    {
      name: 'Phone number',
      there: true,
    },
    {
      name: 'City',
      there: false,
    },
    {
      name: 'Birth year',
      there: false,
    },
    {
      name: 'Bank account',
      there: true,
    },
  ],
};

/** Fills the gaps. */
export function readSensitiveColumnsOptions(
  options: Partial<SensitiveColumnsOptions> = {},
): SensitiveColumnsOptions {
  return { ...SENSITIVE_COLUMNS_DEFAULTS, ...options };
}
