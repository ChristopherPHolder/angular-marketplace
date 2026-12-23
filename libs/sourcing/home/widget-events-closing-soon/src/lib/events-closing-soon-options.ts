/** What a market can choose about this widget. */
export interface EventsClosingSoonOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const EVENTS_CLOSING_SOON_DEFAULTS: EventsClosingSoonOptions = {
  title: 'Next event to close',
  link: 'Open the event',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readEventsClosingSoonOptions(
  options: Partial<EventsClosingSoonOptions> = {},
): EventsClosingSoonOptions {
  return { ...EVENTS_CLOSING_SOON_DEFAULTS, ...options };
}
