/** One line in the studio. */
export interface AdventCalendarThing {
  readonly name: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface AdventCalendarOptions {
  readonly title: string;
  readonly rows: readonly AdventCalendarThing[];
}

export const ADVENT_CALENDAR_DEFAULTS: AdventCalendarOptions = {
  title: 'Advent calendar',
  rows: [
    {
      name: 'Door one',
      text: 'Free delivery',
    },
    {
      name: 'Door two',
      text: 'Five percent off',
    },
    {
      name: 'Door three',
      text: 'A gift with your order',
    },
    {
      name: 'Door four',
      text: 'Double points',
    },
  ],
};

/** Fills the gaps. */
export function readAdventCalendarOptions(
  options: Partial<AdventCalendarOptions> = {},
): AdventCalendarOptions {
  return { ...ADVENT_CALENDAR_DEFAULTS, ...options };
}
