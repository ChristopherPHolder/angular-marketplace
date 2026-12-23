/** One line in the studio. */
export interface MissingAnswersThing {
  readonly name: string;
  readonly there: boolean;
}

/** What a market can choose about this widget. */
export interface MissingAnswersOptions {
  readonly title: string;
  readonly rows: readonly MissingAnswersThing[];
}

export const MISSING_ANSWERS_DEFAULTS: MissingAnswersOptions = {
  title: 'Application answers',
  rows: [
    {
      name: 'Business name',
      there: true,
    },
    {
      name: 'Tax number',
      there: false,
    },
    {
      name: 'Return address',
      there: false,
    },
    {
      name: 'What they sell',
      there: true,
    },
    {
      name: 'Bank account',
      there: true,
    },
  ],
};

/** Fills the gaps. */
export function readMissingAnswersOptions(
  options: Partial<MissingAnswersOptions> = {},
): MissingAnswersOptions {
  return { ...MISSING_ANSWERS_DEFAULTS, ...options };
}
