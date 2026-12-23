/** One line in the studio. */
export interface NoisyAlertsPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface NoisyAlertsOptions {
  readonly title: string;
  readonly rows: readonly NoisyAlertsPoint[];
}

export const NOISY_ALERTS_DEFAULTS: NoisyAlertsOptions = {
  title: 'Noisy alerts',
  rows: [
    {
      label: 'Stock below ten',
      value: 184,
    },
    {
      label: 'Slow answers',
      value: 97,
    },
    {
      label: 'Refunds above usual',
      value: 23,
    },
  ],
};

/** Fills the gaps. */
export function readNoisyAlertsOptions(
  options: Partial<NoisyAlertsOptions> = {},
): NoisyAlertsOptions {
  return { ...NOISY_ALERTS_DEFAULTS, ...options };
}
