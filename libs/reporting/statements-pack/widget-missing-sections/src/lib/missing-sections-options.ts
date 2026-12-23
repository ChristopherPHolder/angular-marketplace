/** One line in the studio. */
export interface MissingSectionsThing {
  readonly name: string;
  readonly there: boolean;
}

/** What a market can choose about this widget. */
export interface MissingSectionsOptions {
  readonly title: string;
  readonly rows: readonly MissingSectionsThing[];
}

export const MISSING_SECTIONS_DEFAULTS: MissingSectionsOptions = {
  title: 'Sections of the pack',
  rows: [
    {
      name: 'Letter from the board',
      there: false,
    },
    {
      name: 'Sales figures',
      there: true,
    },
    {
      name: 'Risk review',
      there: false,
    },
    {
      name: 'Sustainability',
      there: true,
    },
    {
      name: 'Outlook',
      there: false,
    },
  ],
};

/** Fills the gaps. */
export function readMissingSectionsOptions(
  options: Partial<MissingSectionsOptions> = {},
): MissingSectionsOptions {
  return { ...MISSING_SECTIONS_DEFAULTS, ...options };
}
