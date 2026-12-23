/** One line in the studio. */
export interface FalseAlarmsPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface FalseAlarmsOptions {
  readonly title: string;
  readonly rows: readonly FalseAlarmsPoint[];
}

export const FALSE_ALARMS_DEFAULTS: FalseAlarmsOptions = {
  title: 'False alarms',
  rows: [
    {
      label: 'Week 46',
      value: 58,
    },
    {
      label: 'Week 47',
      value: 44,
    },
    {
      label: 'Week 48',
      value: 39,
    },
    {
      label: 'Week 49',
      value: 41,
    },
    {
      label: 'Week 50',
      value: 27,
    },
  ],
};

/** Fills the gaps. */
export function readFalseAlarmsOptions(
  options: Partial<FalseAlarmsOptions> = {},
): FalseAlarmsOptions {
  return { ...FALSE_ALARMS_DEFAULTS, ...options };
}
