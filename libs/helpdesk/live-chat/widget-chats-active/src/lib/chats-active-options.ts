/** What a market can choose about this widget. */
export interface ChatsActiveOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CHATS_ACTIVE_DEFAULTS: ChatsActiveOptions = {
  title: 'Chats wrapped up',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readChatsActiveOptions(
  options: Partial<ChatsActiveOptions> = {},
): ChatsActiveOptions {
  return { ...CHATS_ACTIVE_DEFAULTS, ...options };
}
