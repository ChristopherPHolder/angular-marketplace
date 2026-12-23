/** What a market can choose about this widget. */
export interface LatestNotificationsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LATEST_NOTIFICATIONS_DEFAULTS: LatestNotificationsOptions = {
  title: 'Latest news for you',
  count: 4,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLatestNotificationsOptions(
  options: Partial<LatestNotificationsOptions> = {},
): LatestNotificationsOptions {
  const chosen = { ...LATEST_NOTIFICATIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
