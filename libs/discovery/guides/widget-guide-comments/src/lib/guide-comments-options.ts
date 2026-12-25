/** What a market can choose about this widget. */
export interface GuideCommentsOptions {
  /** Above the form. */
  readonly title: string;
  /** How many at first. A button shows more. */
  readonly count: number;
  readonly order: 'oldest first' | 'newest first';
  /** Whether people can still write one. */
  readonly open: boolean;
}

export const GUIDE_COMMENTS_DEFAULTS: GuideCommentsOptions = {
  title: 'Write a comment',
  count: 20,
  order: 'oldest first',
  open: true,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readGuideCommentsOptions(
  options: Partial<GuideCommentsOptions> = {},
): GuideCommentsOptions {
  const chosen = { ...GUIDE_COMMENTS_DEFAULTS, ...options };
  return { ...chosen, count: Math.min(100, Math.max(1, chosen.count)) };
}
