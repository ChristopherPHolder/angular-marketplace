/** What a market can choose about this widget. */
export interface EventHeroOptions {
  readonly label: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const EVENT_HERO_DEFAULTS: EventHeroOptions = {
  label: 'See the details',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readEventHeroOptions(
  options: Partial<EventHeroOptions> = {},
): EventHeroOptions {
  return { ...EVENT_HERO_DEFAULTS, ...options };
}
