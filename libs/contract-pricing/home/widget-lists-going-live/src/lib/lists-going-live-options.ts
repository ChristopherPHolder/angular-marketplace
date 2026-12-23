/** What a market can choose about this widget. */
export interface ListsGoingLiveOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const LISTS_GOING_LIVE_DEFAULTS: ListsGoingLiveOptions = {
  title: 'Next list goes live',
  link: 'Open the list',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readListsGoingLiveOptions(
  options: Partial<ListsGoingLiveOptions> = {},
): ListsGoingLiveOptions {
  return { ...LISTS_GOING_LIVE_DEFAULTS, ...options };
}
