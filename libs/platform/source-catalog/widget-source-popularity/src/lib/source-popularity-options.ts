/** One line in the studio. */
export interface SourcePopularityPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface SourcePopularityOptions {
  readonly title: string;
  readonly rows: readonly SourcePopularityPoint[];
}

export const SOURCE_POPULARITY_DEFAULTS: SourcePopularityOptions = {
  title: 'Popular sources',
  rows: [
    {
      label: 'Shop system',
      value: 48,
    },
    {
      label: 'Ticket system',
      value: 23,
    },
    {
      label: 'Warehouse system',
      value: 17,
    },
  ],
};

/** Fills the gaps. */
export function readSourcePopularityOptions(
  options: Partial<SourcePopularityOptions> = {},
): SourcePopularityOptions {
  return { ...SOURCE_POPULARITY_DEFAULTS, ...options };
}
