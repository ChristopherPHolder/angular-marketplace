/** What a market can choose about this widget. */
export interface GuideFinderOptions {
  /** Above the topics. */
  readonly title: string;
  /** Whether people can look for words too. */
  readonly search: boolean;
}

export const GUIDE_FINDER_DEFAULTS: GuideFinderOptions = {
  title: 'Topics',
  search: true,
};

/** Fills the gaps. */
export function readGuideFinderOptions(
  options: Partial<GuideFinderOptions> = {},
): GuideFinderOptions {
  return { ...GUIDE_FINDER_DEFAULTS, ...options };
}
