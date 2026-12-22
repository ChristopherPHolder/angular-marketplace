/** What a market can choose about this widget. */
export interface ContentsListOptions {
  readonly title: string;
  readonly headings: readonly string[];
}

export const CONTENTS_LIST_DEFAULTS: ContentsListOptions = {
  title: 'On this page',
  headings: ['How it works here', 'Good to know', 'Questions people ask'],
};

/** Fills the gaps. */
export function readContentsListOptions(
  options: Partial<ContentsListOptions> = {},
): ContentsListOptions {
  return { ...CONTENTS_LIST_DEFAULTS, ...options };
}
