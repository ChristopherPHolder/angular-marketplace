/** What a market can choose about this widget. */
export interface MyEventsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MY_EVENTS_DEFAULTS: MyEventsOptions = {
  title: 'My sourcing events',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMyEventsOptions(
  options: Partial<MyEventsOptions> = {},
): MyEventsOptions {
  const chosen = { ...MY_EVENTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
