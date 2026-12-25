/** What a market can choose about this widget. */
export interface GuideTagsOptions {
  /** Above the tags. */
  readonly title: string;
  /** How many at most: those that most guides have. */
  readonly count: number;
}

export const GUIDE_TAGS_DEFAULTS: GuideTagsOptions = {
  title: 'Tags',
  count: 45,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readGuideTagsOptions(
  options: Partial<GuideTagsOptions> = {},
): GuideTagsOptions {
  const chosen = { ...GUIDE_TAGS_DEFAULTS, ...options };
  return { ...chosen, count: Math.min(100, Math.max(1, chosen.count)) };
}
