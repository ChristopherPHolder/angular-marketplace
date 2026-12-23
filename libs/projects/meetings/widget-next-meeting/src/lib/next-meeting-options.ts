/** What a market can choose about this widget. */
export interface NextMeetingOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_MEETING_DEFAULTS: NextMeetingOptions = {
  title: 'Next meeting task',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextMeetingOptions(
  options: Partial<NextMeetingOptions> = {},
): NextMeetingOptions {
  return { ...NEXT_MEETING_DEFAULTS, ...options };
}
