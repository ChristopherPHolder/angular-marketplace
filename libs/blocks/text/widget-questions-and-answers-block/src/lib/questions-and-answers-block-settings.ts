import { widgetSettings } from '@marketplace/core/widgets/util';
import { readQuestionsAndAnswersBlockOptions } from './questions-and-answers-block-options';

/** What the studio asks about “Questions and answers block”. */
export const questionsandanswersblockSettings = widgetSettings(
  readQuestionsAndAnswersBlockOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'questions',
      label: 'Questions and answers',
      type: 'rows',
      columns: [
        { name: 'question', label: 'Question', type: 'text', required: true },
        { name: 'answer', label: 'Answer', type: 'text', required: true },
      ],
    },
  ],
);
