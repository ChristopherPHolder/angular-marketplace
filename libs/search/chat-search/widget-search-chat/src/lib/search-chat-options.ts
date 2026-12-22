/** What a market can choose about this widget. */
export interface SearchChatOptions {
  readonly title: string;
  readonly text: string;
  readonly submit: string;
  readonly thanks: string;
}

export const SEARCH_CHAT_DEFAULTS: SearchChatOptions = {
  title: 'Tell us what you need',
  text: 'In your own words, as you would to somebody in a shop. We come back with a few things that fit.',
  submit: 'Ask',
  thanks: 'We are looking. The answer is in your messages in a moment',
};

/** Fills the gaps. */
export function readSearchChatOptions(
  options: Partial<SearchChatOptions> = {},
): SearchChatOptions {
  return { ...SEARCH_CHAT_DEFAULTS, ...options };
}
