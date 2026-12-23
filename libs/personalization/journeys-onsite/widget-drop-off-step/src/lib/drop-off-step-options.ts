/** One line in the studio. */
export interface DropOffStepPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface DropOffStepOptions {
  readonly title: string;
  readonly rows: readonly DropOffStepPoint[];
}

export const DROP_OFF_STEP_DEFAULTS: DropOffStepOptions = {
  title: 'Where people leave',
  rows: [
    {
      label: 'Choose delivery',
      value: 1240,
    },
    {
      label: 'Create an account',
      value: 980,
    },
    {
      label: 'Add to bag',
      value: 410,
    },
    {
      label: 'Pay',
      value: 190,
    },
  ],
};

/** Fills the gaps. */
export function readDropOffStepOptions(
  options: Partial<DropOffStepOptions> = {},
): DropOffStepOptions {
  return { ...DROP_OFF_STEP_DEFAULTS, ...options };
}
