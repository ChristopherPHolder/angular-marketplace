/** One question, and its answer. */
export interface QuestionAndAnswer {
  readonly question: string;
  readonly answer: string;
}

/** What a market can choose about this widget. */
export interface QuestionsAndAnswersBlockOptions {
  readonly title: string;
  readonly questions: readonly QuestionAndAnswer[];
}

export const QUESTIONS_AND_ANSWERS_BLOCK_DEFAULTS: QuestionsAndAnswersBlockOptions =
  {
    title: 'Questions people ask',
    questions: [
      {
        question: 'Can I ask something before I decide?',
        answer:
          'Yes. The page of everything here has a way to write to the seller.',
      },
      {
        question: 'How do I find something again?',
        answer: 'Press the heart. What you saved waits for you in one place.',
      },
      {
        question: 'Who am I dealing with?',
        answer:
          'Every seller has a page. It says how long they have been here and what others say about them.',
      },
      {
        question: 'What if I don’t find it?',
        answer: 'Save your search, and we tell you when something new fits.',
      },
    ],
  };

/** Fills the gaps. */
export function readQuestionsAndAnswersBlockOptions(
  options: Partial<QuestionsAndAnswersBlockOptions> = {},
): QuestionsAndAnswersBlockOptions {
  return { ...QUESTIONS_AND_ANSWERS_BLOCK_DEFAULTS, ...options };
}
