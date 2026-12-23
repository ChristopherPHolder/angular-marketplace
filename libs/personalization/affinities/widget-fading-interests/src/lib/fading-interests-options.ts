/** One line in the studio. */
export interface FadingInterestsPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface FadingInterestsOptions {
  readonly title: string;
  readonly rows: readonly FadingInterestsPoint[];
}

export const FADING_INTERESTS_DEFAULTS: FadingInterestsOptions = {
  title: 'Fading interests',
  rows: [
    {
      label: 'August',
      value: 92,
    },
    {
      label: 'September',
      value: 74,
    },
    {
      label: 'October',
      value: 51,
    },
    {
      label: 'November',
      value: 33,
    },
    {
      label: 'December',
      value: 19,
    },
  ],
};

/** Fills the gaps. */
export function readFadingInterestsOptions(
  options: Partial<FadingInterestsOptions> = {},
): FadingInterestsOptions {
  return { ...FADING_INTERESTS_DEFAULTS, ...options };
}
