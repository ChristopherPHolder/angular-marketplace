/** One line in the studio. */
export interface EventsPerMinutePoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface EventsPerMinuteOptions {
  readonly title: string;
  readonly rows: readonly EventsPerMinutePoint[];
}

export const EVENTS_PER_MINUTE_DEFAULTS: EventsPerMinuteOptions = {
  title: 'Events per minute',
  rows: [
    {
      label: '10:00',
      value: 820,
    },
    {
      label: '10:05',
      value: 910,
    },
    {
      label: '10:10',
      value: 1440,
    },
    {
      label: '10:15',
      value: 1180,
    },
    {
      label: '10:20',
      value: 960,
    },
  ],
};

/** Fills the gaps. */
export function readEventsPerMinuteOptions(
  options: Partial<EventsPerMinuteOptions> = {},
): EventsPerMinuteOptions {
  return { ...EVENTS_PER_MINUTE_DEFAULTS, ...options };
}
