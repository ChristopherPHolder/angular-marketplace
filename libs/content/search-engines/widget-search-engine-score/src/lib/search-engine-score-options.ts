/** One line in the studio. */
export interface SearchEngineScorePart {
  readonly name: string;
  readonly share: number;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface SearchEngineScoreOptions {
  readonly title: string;
  readonly parts: readonly SearchEngineScorePart[];
}

export const SEARCH_ENGINE_SCORE_DEFAULTS: SearchEngineScoreOptions = {
  title: 'Search engine score',
  parts: [
    {
      name: 'Titles',
      share: 85,
      text: 'Most are short and clear',
    },
    {
      name: 'Descriptions',
      share: 60,
      text: 'Some are missing',
    },
    {
      name: 'Pictures',
      share: 75,
      text: 'Most have a description',
    },
    {
      name: 'Links',
      share: 80,
      text: 'Few lead nowhere',
    },
  ],
};

/** Fills the gaps. */
export function readSearchEngineScoreOptions(
  options: Partial<SearchEngineScoreOptions> = {},
): SearchEngineScoreOptions {
  return { ...SEARCH_ENGINE_SCORE_DEFAULTS, ...options };
}
