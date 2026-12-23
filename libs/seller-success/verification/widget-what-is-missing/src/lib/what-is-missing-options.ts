/** One line in the studio. */
export interface WhatIsMissingThing {
  readonly name: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface WhatIsMissingOptions {
  readonly title: string;
  readonly rows: readonly WhatIsMissingThing[];
}

export const WHAT_IS_MISSING_DEFAULTS: WhatIsMissingOptions = {
  title: 'To get verified',
  rows: [
    {
      name: 'Identity',
      text: 'A passport or identity card',
    },
    {
      name: 'Address',
      text: 'A bill from the last three months',
    },
    {
      name: 'Business register',
      text: 'For professional sellers',
    },
  ],
};

/** Fills the gaps. */
export function readWhatIsMissingOptions(
  options: Partial<WhatIsMissingOptions> = {},
): WhatIsMissingOptions {
  return { ...WHAT_IS_MISSING_DEFAULTS, ...options };
}
