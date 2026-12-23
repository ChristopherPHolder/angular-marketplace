/** What a market can choose about this widget. */
export interface SuggestedReplyOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SUGGESTED_REPLY_DEFAULTS: SuggestedReplyOptions = {
  title: 'A reply worth using',
  link: 'Open a reply worth using',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readSuggestedReplyOptions(
  options: Partial<SuggestedReplyOptions> = {},
): SuggestedReplyOptions {
  return { ...SUGGESTED_REPLY_DEFAULTS, ...options };
}
