/** What a market can choose about this widget. */
export interface TeamListOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const TEAM_LIST_DEFAULTS: TeamListOptions = {
  title: 'The team',
  attribute: 'team',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readTeamListOptions(
  options: Partial<TeamListOptions> = {},
): TeamListOptions {
  return { ...TEAM_LIST_DEFAULTS, ...options };
}
