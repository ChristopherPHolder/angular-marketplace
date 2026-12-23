/** One line in the studio. */
export interface PackageUsagePoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface PackageUsageOptions {
  readonly title: string;
  readonly rows: readonly PackageUsagePoint[];
}

export const PACKAGE_USAGE_DEFAULTS: PackageUsageOptions = {
  title: 'Packages in use',
  rows: [
    {
      label: 'Starter',
      value: 34,
    },
    {
      label: 'Growth',
      value: 51,
    },
    {
      label: 'Enterprise',
      value: 12,
    },
  ],
};

/** Fills the gaps. */
export function readPackageUsageOptions(
  options: Partial<PackageUsageOptions> = {},
): PackageUsageOptions {
  return { ...PACKAGE_USAGE_DEFAULTS, ...options };
}
