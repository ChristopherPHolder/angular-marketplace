/** What a market can choose about this widget. */
export interface OverturnedShareOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const OVERTURNED_SHARE_DEFAULTS: OverturnedShareOptions = {
  title: 'Appeals settled',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readOverturnedShareOptions(
  options: Partial<OverturnedShareOptions> = {},
): OverturnedShareOptions {
  return { ...OVERTURNED_SHARE_DEFAULTS, ...options };
}
