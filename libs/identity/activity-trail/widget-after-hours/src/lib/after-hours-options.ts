/** One line in the studio. */
export interface AfterHoursPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface AfterHoursOptions {
  readonly title: string;
  readonly rows: readonly AfterHoursPoint[];
}

export const AFTER_HOURS_DEFAULTS: AfterHoursOptions = {
  title: 'After hours',
  rows: [
    {
      label: 'Monday',
      value: 3,
    },
    {
      label: 'Tuesday',
      value: 1,
    },
    {
      label: 'Wednesday',
      value: 14,
    },
    {
      label: 'Thursday',
      value: 2,
    },
    {
      label: 'Friday',
      value: 5,
    },
  ],
};

/** Fills the gaps. */
export function readAfterHoursOptions(
  options: Partial<AfterHoursOptions> = {},
): AfterHoursOptions {
  return { ...AFTER_HOURS_DEFAULTS, ...options };
}
