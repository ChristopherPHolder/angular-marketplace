/** What a market can choose about this widget. */
export interface DueInspectionsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DUE_INSPECTIONS_DEFAULTS: DueInspectionsOptions = {
  title: 'Due inspections',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDueInspectionsOptions(
  options: Partial<DueInspectionsOptions> = {},
): DueInspectionsOptions {
  const chosen = { ...DUE_INSPECTIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
