/** What a market can choose about this widget. */
export interface EventHeroOptions {
  readonly label: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const EVENT_HERO_DEFAULTS: EventHeroOptions = {
  label: 'See the details',
  count: 7,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readEventHeroOptions(
  options: Partial<EventHeroOptions> = {},
): EventHeroOptions {
  const chosen = { ...EVENT_HERO_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(12, Math.max(3, chosen.count)),
  };
}
