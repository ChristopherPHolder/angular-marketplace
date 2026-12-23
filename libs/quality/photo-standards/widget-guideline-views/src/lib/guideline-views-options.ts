/** What a market can choose about this widget. */
export interface GuidelineViewsOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const GUIDELINE_VIEWS_DEFAULTS: GuidelineViewsOptions = {
  title: 'The photo guideline',
  link: 'Open the photo guideline',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readGuidelineViewsOptions(
  options: Partial<GuidelineViewsOptions> = {},
): GuidelineViewsOptions {
  return { ...GUIDELINE_VIEWS_DEFAULTS, ...options };
}
