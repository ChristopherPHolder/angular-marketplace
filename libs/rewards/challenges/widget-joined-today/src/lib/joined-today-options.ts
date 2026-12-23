/** What a market can choose about this widget. */
export interface JoinedTodayOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const JOINED_TODAY_DEFAULTS: JoinedTodayOptions = {
  title: 'Challenge prizes taken',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readJoinedTodayOptions(
  options: Partial<JoinedTodayOptions> = {},
): JoinedTodayOptions {
  return { ...JOINED_TODAY_DEFAULTS, ...options };
}
