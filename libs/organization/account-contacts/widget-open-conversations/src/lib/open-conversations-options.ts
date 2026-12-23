/** What a market can choose about this widget. */
export interface OpenConversationsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OPEN_CONVERSATIONS_DEFAULTS: OpenConversationsOptions = {
  title: 'Open conversations',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOpenConversationsOptions(
  options: Partial<OpenConversationsOptions> = {},
): OpenConversationsOptions {
  const chosen = { ...OPEN_CONVERSATIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
