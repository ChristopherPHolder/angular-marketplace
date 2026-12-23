/** One line in the studio. */
export interface PurposesMissingThing {
  readonly name: string;
  readonly there: boolean;
}

/** What a market can choose about this widget. */
export interface PurposesMissingOptions {
  readonly title: string;
  readonly rows: readonly PurposesMissingThing[];
}

export const PURPOSES_MISSING_DEFAULTS: PurposesMissingOptions = {
  title: 'Purposes explained',
  rows: [
    {
      name: 'Recommendations',
      there: true,
    },
    {
      name: 'Emails',
      there: true,
    },
    {
      name: 'Measuring',
      there: false,
    },
    {
      name: 'Partner offers',
      there: false,
    },
  ],
};

/** Fills the gaps. */
export function readPurposesMissingOptions(
  options: Partial<PurposesMissingOptions> = {},
): PurposesMissingOptions {
  return { ...PURPOSES_MISSING_DEFAULTS, ...options };
}
