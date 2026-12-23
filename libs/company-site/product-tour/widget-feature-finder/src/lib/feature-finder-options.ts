/** One question. The answers go from little to much. */
export interface FeatureFinderQuestion {
  readonly text: string;
  readonly answers: readonly string[];
}

/** What we would take, and why. */
export interface FeatureFinderAdvice {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface FeatureFinderOptions {
  readonly title: string;
  readonly questions: readonly FeatureFinderQuestion[];
  readonly advice: readonly FeatureFinderAdvice[];
}

export const FEATURE_FINDER_DEFAULTS: FeatureFinderOptions = {
  title: 'Which part suits you?',
  questions: [
    {
      text: 'What do you sell?',
      answers: ['Single things', 'A range', 'Services'],
    },
    {
      text: 'How many of you work on it?',
      answers: ['Just me', 'A few', 'A whole team'],
    },
    {
      text: 'What matters most?',
      answers: ['Speed', 'Control', 'Reach'],
    },
  ],
  advice: [
    {
      title: 'Start with listings',
      text: 'Put things up and see what people ask.',
    },
    {
      title: 'Add your team',
      text: 'Share the work and see who does what.',
    },
    {
      title: 'Automate it',
      text: 'Let rules do what repeats.',
    },
  ],
};

/** Fills the gaps. */
export function readFeatureFinderOptions(
  options: Partial<FeatureFinderOptions> = {},
): FeatureFinderOptions {
  return { ...FEATURE_FINDER_DEFAULTS, ...options };
}
