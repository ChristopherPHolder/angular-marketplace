/** What a market can choose about this widget. */
export interface PeopleInsideOptions {
  readonly title: string;
}

export const PEOPLE_INSIDE_DEFAULTS: PeopleInsideOptions = {
  title: 'People inside',
};

/** Fills the gaps. */
export function readPeopleInsideOptions(
  options: Partial<PeopleInsideOptions> = {},
): PeopleInsideOptions {
  return { ...PEOPLE_INSIDE_DEFAULTS, ...options };
}
