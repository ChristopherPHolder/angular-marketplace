/** What a market can choose about this widget. */
export interface AppUpdatesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const APP_UPDATES_DEFAULTS: AppUpdatesOptions = {
  title: 'Apps waiting for you',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAppUpdatesOptions(
  options: Partial<AppUpdatesOptions> = {},
): AppUpdatesOptions {
  const chosen = { ...APP_UPDATES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
