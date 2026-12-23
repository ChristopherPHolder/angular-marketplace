/** One question. The answers go from little to much. */
export interface NeedsQuizQuestion {
  readonly text: string;
  readonly answers: readonly string[];
}

/** What we would take, and why. */
export interface NeedsQuizAdvice {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface NeedsQuizOptions {
  readonly title: string;
  readonly questions: readonly NeedsQuizQuestion[];
  readonly advice: readonly NeedsQuizAdvice[];
}

export const NEEDS_QUIZ_DEFAULTS: NeedsQuizOptions = {
  title: 'What do you need?',
  questions: [
    {
      text: 'How often will you use it?',
      answers: ['Now and then', 'Every week', 'Every day'],
    },
    {
      text: 'Who is it for?',
      answers: ['Just me', 'Two of us', 'A whole household'],
    },
    {
      text: 'What matters most?',
      answers: ['The price', 'That it lasts', 'The newest features'],
    },
  ],
  advice: [
    {
      title: 'Keep it simple',
      text: 'A used one does all you need, and costs much less.',
    },
    {
      title: 'The middle way',
      text: 'A solid model with a warranty serves you for years.',
    },
    {
      title: 'Take the best',
      text: 'Heavy use pays off with better parts that can be repaired.',
    },
  ],
};

/** Fills the gaps. */
export function readNeedsQuizOptions(
  options: Partial<NeedsQuizOptions> = {},
): NeedsQuizOptions {
  return { ...NEEDS_QUIZ_DEFAULTS, ...options };
}
