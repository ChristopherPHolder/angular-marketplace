/** What a market can choose about this widget. */
export interface TeamLeadersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TEAM_LEADERS_DEFAULTS: TeamLeadersOptions = {
  title: 'Furthest along',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTeamLeadersOptions(
  options: Partial<TeamLeadersOptions> = {},
): TeamLeadersOptions {
  const chosen = { ...TEAM_LEADERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
