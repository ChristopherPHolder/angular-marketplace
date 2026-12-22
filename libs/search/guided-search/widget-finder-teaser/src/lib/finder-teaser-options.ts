/** One question. The answers go from little to much. */
export interface FinderTeaserQuestion {
  readonly text: string;
  readonly answers: readonly string[];
}

/** What we would take, and why. */
export interface FinderTeaserAdvice {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface FinderTeaserOptions {
  readonly title: string;
  readonly questions: readonly FinderTeaserQuestion[];
  readonly advice: readonly FinderTeaserAdvice[];
}

export const FINDER_TEASER_DEFAULTS: FinderTeaserOptions = {
  title: 'Not sure where to start?',
  questions: [
    {
      text: 'Who is it for?',
      answers: ['Just me', 'Somebody else', 'A whole household'],
    },
    {
      text: 'How often will it be used?',
      answers: ['Now and then', 'Every week', 'Every day'],
    },
    {
      text: 'What matters most?',
      answers: ['The price', 'That it lasts', 'That it is special'],
    },
  ],
  advice: [
    {
      title: 'Start with used things',
      text: 'They cost half, and for now and then they are more than good enough.',
    },
    {
      title: 'Look at what others kept',
      text: 'Things with many good reviews and a seller who answers.',
    },
    {
      title: 'Go for something new',
      text: 'With a warranty, and somebody to call if anything is wrong.',
    },
  ],
};

/** Fills the gaps. */
export function readFinderTeaserOptions(
  options: Partial<FinderTeaserOptions> = {},
): FinderTeaserOptions {
  return { ...FINDER_TEASER_DEFAULTS, ...options };
}
