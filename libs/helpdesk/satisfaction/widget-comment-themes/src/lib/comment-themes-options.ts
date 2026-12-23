/** What a market can choose about this widget. */
export interface CommentThemesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const COMMENT_THEMES_DEFAULTS: CommentThemesOptions = {
  title: 'Surveys by kind',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCommentThemesOptions(
  options: Partial<CommentThemesOptions> = {},
): CommentThemesOptions {
  const chosen = { ...COMMENT_THEMES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
