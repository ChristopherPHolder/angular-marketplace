/** What a market can choose about this widget. */
export interface ChatButtonOptions {
  readonly title: string;
}

export const CHAT_BUTTON_DEFAULTS: ChatButtonOptions = {
  title: 'Ask the assistant',
};

/** Fills the gaps. */
export function readChatButtonOptions(
  options: Partial<ChatButtonOptions> = {},
): ChatButtonOptions {
  return { ...CHAT_BUTTON_DEFAULTS, ...options };
}
