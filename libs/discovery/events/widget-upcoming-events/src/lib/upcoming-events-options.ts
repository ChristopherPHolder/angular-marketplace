/** What a market can choose about this widget. */
export interface UpcomingEventsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UPCOMING_EVENTS_DEFAULTS: UpcomingEventsOptions = {
  title: 'Coming up',
  count: 4,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUpcomingEventsOptions(
  options: Partial<UpcomingEventsOptions> = {},
): UpcomingEventsOptions {
  const chosen = { ...UPCOMING_EVENTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
