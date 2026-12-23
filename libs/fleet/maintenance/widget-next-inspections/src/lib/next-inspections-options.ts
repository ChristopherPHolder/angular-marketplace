/** What a market can choose about this widget. */
export interface NextInspectionsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_INSPECTIONS_DEFAULTS: NextInspectionsOptions = {
  title: 'Next inspections',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNextInspectionsOptions(
  options: Partial<NextInspectionsOptions> = {},
): NextInspectionsOptions {
  const chosen = { ...NEXT_INSPECTIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
