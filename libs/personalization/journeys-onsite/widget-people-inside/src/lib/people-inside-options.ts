/** What a market can choose about this widget. */
export interface PeopleInsideOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PEOPLE_INSIDE_DEFAULTS: PeopleInsideOptions = {
  title: 'Journeys running',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPeopleInsideOptions(
  options: Partial<PeopleInsideOptions> = {},
): PeopleInsideOptions {
  const chosen = { ...PEOPLE_INSIDE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
