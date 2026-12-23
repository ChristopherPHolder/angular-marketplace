/** What a market can choose about this widget. */
export interface GroupSizeOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const GROUP_SIZE_DEFAULTS: GroupSizeOptions = {
  title: 'How many of you?',
  attribute: 'group-sizes',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readGroupSizeOptions(
  options: Partial<GroupSizeOptions> = {},
): GroupSizeOptions {
  return { ...GROUP_SIZE_DEFAULTS, ...options };
}
