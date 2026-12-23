/** What a market can choose about this widget. */
export interface ApplicationStateOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const APPLICATION_STATE_DEFAULTS: ApplicationStateOptions = {
  title: 'Applications by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readApplicationStateOptions(
  options: Partial<ApplicationStateOptions> = {},
): ApplicationStateOptions {
  const chosen = { ...APPLICATION_STATE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
