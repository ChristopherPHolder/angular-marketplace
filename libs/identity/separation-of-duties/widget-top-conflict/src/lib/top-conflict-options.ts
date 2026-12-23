/** One line in the studio. */
export interface TopConflictPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface TopConflictOptions {
  readonly title: string;
  readonly rows: readonly TopConflictPoint[];
}

export const TOP_CONFLICT_DEFAULTS: TopConflictOptions = {
  title: 'Top conflicts',
  rows: [
    {
      label: 'Order and approve',
      value: 14,
    },
    {
      label: 'Create seller and pay out',
      value: 6,
    },
    {
      label: 'Write and publish rules',
      value: 4,
    },
  ],
};

/** Fills the gaps. */
export function readTopConflictOptions(
  options: Partial<TopConflictOptions> = {},
): TopConflictOptions {
  return { ...TOP_CONFLICT_DEFAULTS, ...options };
}
