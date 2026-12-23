/** What a market can choose about this widget. */
export interface UnreadChangesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNREAD_CHANGES_DEFAULTS: UnreadChangesOptions = {
  title: 'Changed lately',
  count: 4,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnreadChangesOptions(
  options: Partial<UnreadChangesOptions> = {},
): UnreadChangesOptions {
  const chosen = { ...UNREAD_CHANGES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
