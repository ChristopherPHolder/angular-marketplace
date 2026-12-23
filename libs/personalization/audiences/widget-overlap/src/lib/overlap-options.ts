/** One line in the studio. */
export interface OverlapPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface OverlapOptions {
  readonly title: string;
  readonly rows: readonly OverlapPoint[];
}

export const OVERLAP_DEFAULTS: OverlapOptions = {
  title: 'Overlap',
  rows: [
    {
      label: 'Cyclists and campers',
      value: 4200,
    },
    {
      label: 'New parents and savers',
      value: 2900,
    },
    {
      label: 'Collectors and bidders',
      value: 1700,
    },
  ],
};

/** Fills the gaps. */
export function readOverlapOptions(
  options: Partial<OverlapOptions> = {},
): OverlapOptions {
  return { ...OVERLAP_DEFAULTS, ...options };
}
