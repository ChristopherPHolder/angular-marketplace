/** One line in the studio. */
export interface MatchScorePart {
  readonly name: string;
  readonly share: number;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface MatchScoreOptions {
  readonly title: string;
  readonly parts: readonly MatchScorePart[];
}

export const MATCH_SCORE_DEFAULTS: MatchScoreOptions = {
  title: 'Does it suit you?',
  parts: [
    {
      name: 'Easy to start with',
      share: 90,
      text: 'Nothing to set up',
    },
    {
      name: 'Space it needs',
      share: 70,
      text: 'Fits in a small room',
    },
    {
      name: 'Running costs',
      share: 65,
      text: 'Parts now and then',
    },
    {
      name: 'How long it lasts',
      share: 85,
      text: 'Made to be repaired',
    },
  ],
};

/** Fills the gaps. */
export function readMatchScoreOptions(
  options: Partial<MatchScoreOptions> = {},
): MatchScoreOptions {
  return { ...MATCH_SCORE_DEFAULTS, ...options };
}
