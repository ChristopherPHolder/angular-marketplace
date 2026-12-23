/** What a market can choose about this widget. */
export interface TodaySInstallsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TODAY_SINSTALLS_DEFAULTS: TodaySInstallsOptions = {
  title: 'Today’s installs',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTodaySInstallsOptions(
  options: Partial<TodaySInstallsOptions> = {},
): TodaySInstallsOptions {
  const chosen = { ...TODAY_SINSTALLS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
