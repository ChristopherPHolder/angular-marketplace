/** What a market can choose about this widget. */
export interface GroupCardOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const GROUP_CARD_DEFAULTS: GroupCardOptions = {
  title: 'New in the group',
  link: 'See all groups',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readGroupCardOptions(
  options: Partial<GroupCardOptions> = {},
): GroupCardOptions {
  return { ...GROUP_CARD_DEFAULTS, ...options };
}
