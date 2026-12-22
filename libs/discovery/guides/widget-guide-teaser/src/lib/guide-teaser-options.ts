/** What a market can choose about this widget. */
export interface GuideTeaserOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const GUIDE_TEASER_DEFAULTS: GuideTeaserOptions = {
  title: 'Before you decide',
  link: 'Read it',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readGuideTeaserOptions(
  options: Partial<GuideTeaserOptions> = {},
): GuideTeaserOptions {
  return { ...GUIDE_TEASER_DEFAULTS, ...options };
}
