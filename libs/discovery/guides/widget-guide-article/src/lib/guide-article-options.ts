/** What a market can choose about this widget. */
export interface GuideArticleOptions {
  /** The way back to the guides and to its topic, above it. */
  readonly trail: boolean;
  /** Buttons to tell others about it, above and below. */
  readonly share: readonly ('facebook' | 'x' | 'whatsapp')[];
  /** Whether what it says in short comes first. */
  readonly summary: boolean;
}

export const GUIDE_ARTICLE_DEFAULTS: GuideArticleOptions = {
  trail: true,
  share: [],
  summary: true,
};

/** Fills the gaps. */
export function readGuideArticleOptions(
  options: Partial<GuideArticleOptions> = {},
): GuideArticleOptions {
  return { ...GUIDE_ARTICLE_DEFAULTS, ...options };
}
