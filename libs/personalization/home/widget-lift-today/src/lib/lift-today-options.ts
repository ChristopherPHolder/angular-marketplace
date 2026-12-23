/** One line in the studio. */
export interface LiftTodayPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface LiftTodayOptions {
  readonly title: string;
  readonly rows: readonly LiftTodayPoint[];
}

export const LIFT_TODAY_DEFAULTS: LiftTodayOptions = {
  title: 'Lift today',
  rows: [
    {
      label: '08:00',
      value: 4,
    },
    {
      label: '10:00',
      value: 7,
    },
    {
      label: '12:00',
      value: 9,
    },
    {
      label: '14:00',
      value: 8,
    },
    {
      label: '16:00',
      value: 11,
    },
  ],
};

/** Fills the gaps. */
export function readLiftTodayOptions(
  options: Partial<LiftTodayOptions> = {},
): LiftTodayOptions {
  return { ...LIFT_TODAY_DEFAULTS, ...options };
}
