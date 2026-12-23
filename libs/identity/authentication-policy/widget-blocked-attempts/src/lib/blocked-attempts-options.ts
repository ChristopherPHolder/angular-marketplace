/** One line in the studio. */
export interface BlockedAttemptsPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface BlockedAttemptsOptions {
  readonly title: string;
  readonly rows: readonly BlockedAttemptsPoint[];
}

export const BLOCKED_ATTEMPTS_DEFAULTS: BlockedAttemptsOptions = {
  title: 'Blocked attempts',
  rows: [
    {
      label: 'Monday',
      value: 210,
    },
    {
      label: 'Tuesday',
      value: 180,
    },
    {
      label: 'Wednesday',
      value: 640,
    },
    {
      label: 'Thursday',
      value: 230,
    },
    {
      label: 'Friday',
      value: 170,
    },
  ],
};

/** Fills the gaps. */
export function readBlockedAttemptsOptions(
  options: Partial<BlockedAttemptsOptions> = {},
): BlockedAttemptsOptions {
  return { ...BLOCKED_ATTEMPTS_DEFAULTS, ...options };
}
