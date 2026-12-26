/** What a market can choose about this widget. */
export interface RelatedGuidesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
  readonly order: 'most read first' | 'newest first';
  /** Shows what somebody looks for with the “Guide finder” on the same page. */
  readonly found: boolean;
  /** Whether it leads to the page with all of them. */
  readonly all: boolean;
}

export const RELATED_GUIDES_DEFAULTS: RelatedGuidesOptions = {
  title: 'Worth reading',
  count: 4,
  whenEmpty: 'hide',
  order: 'most read first',
  found: false,
  all: true,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRelatedGuidesOptions(
  options: Partial<RelatedGuidesOptions> = {},
): RelatedGuidesOptions {
  const chosen = { ...RELATED_GUIDES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
