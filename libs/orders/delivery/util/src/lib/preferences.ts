/** Who gets a parcel when nobody opens the door. */
export type LeaveWith = 'neighbour' | 'safe-place' | 'pickup-point' | 'nobody';

export const DAY_PARTS = ['morning', 'afternoon', 'evening'] as const;
export type DayPart = (typeof DAY_PARTS)[number];

export interface DeliveryPreferences {
  readonly leaveWith: LeaveWith;
  /** The name of the neighbour, or where the safe place is. */
  readonly where: string;
  /** Such as the code for the gate. */
  readonly note: string;
  /** When somebody is usually at home, such as `1-morning` for Mondays. */
  readonly atHome: readonly string[];
}

export const STANDARD_PREFERENCES: DeliveryPreferences = {
  leaveWith: 'neighbour',
  where: '',
  note: '',
  atHome: [],
};

const WAYS: readonly LeaveWith[] = [
  'neighbour',
  'safe-place',
  'pickup-point',
  'nobody',
];

/** What was kept may be old, or empty. */
export function readPreferences(
  kept: Readonly<Record<string, unknown>> = {},
): DeliveryPreferences {
  const { leaveWith, where, note, atHome } = kept;
  const text = (value: unknown) => (typeof value === 'string' ? value : '');
  return {
    leaveWith:
      WAYS.find((way) => way === leaveWith) ?? STANDARD_PREFERENCES.leaveWith,
    where: text(where),
    note: text(note),
    atHome: Array.isArray(atHome)
      ? atHome.filter((one) => typeof one === 'string')
      : [],
  };
}

/** What stands on the label for the driver. English, for the `text` pipe. */
export function driverReads({ leaveWith, where }: DeliveryPreferences): string {
  switch (leaveWith) {
    case 'neighbour':
      return where
        ? 'Nobody there? Give it to {where}.'
        : 'Nobody there? Give it to any neighbour.';
    case 'safe-place':
      return 'Nobody there? Put it here: {where}';
    case 'pickup-point':
      return 'Nobody there? Take it to the nearest pickup point.';
    case 'nobody':
      return 'Nobody there? Come again the next day.';
  }
}

/** Whether somebody is usually there on that day of the week, `1` for Monday. */
export function isAtHome(
  { atHome }: DeliveryPreferences,
  weekday: number,
): boolean {
  return atHome.some((one) => one.startsWith(`${weekday}-`));
}

export function toggleAtHome(
  atHome: readonly string[],
  weekday: number,
  part: DayPart,
): readonly string[] {
  const slot = `${weekday}-${part}`;
  return atHome.includes(slot)
    ? atHome.filter((one) => one !== slot)
    : [...atHome, slot];
}
