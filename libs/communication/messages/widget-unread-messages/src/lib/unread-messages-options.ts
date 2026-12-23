/** What a market can choose about this widget. */
export interface UnreadMessagesOptions {
  readonly title: string;
}

export const UNREAD_MESSAGES_DEFAULTS: UnreadMessagesOptions = {
  title: 'Messages',
};

/** Fills the gaps. */
export function readUnreadMessagesOptions(
  options: Partial<UnreadMessagesOptions> = {},
): UnreadMessagesOptions {
  return { ...UNREAD_MESSAGES_DEFAULTS, ...options };
}
