/** What a market can choose about this widget. */
export interface AnnouncementStripOptions {
  readonly count: number;
  readonly seconds: number;
  readonly label: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const ANNOUNCEMENT_STRIP_DEFAULTS: AnnouncementStripOptions = {
  count: 5,
  seconds: 6,
  label: 'Have a look',
  link: 'search/results',
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAnnouncementStripOptions(
  options: Partial<AnnouncementStripOptions> = {},
): AnnouncementStripOptions {
  const chosen = { ...ANNOUNCEMENT_STRIP_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(10, Math.max(1, chosen.count)),
    seconds: Math.min(30, Math.max(3, chosen.seconds)),
  };
}
