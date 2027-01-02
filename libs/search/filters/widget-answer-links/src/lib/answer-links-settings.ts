import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readAnswerLinksOptions } from './answer-links-options';

/** What the studio asks about “Answer links”. */
export const answerLinksSettings = widgetSettings(readAnswerLinksOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'type',
    label: 'What is for sale',
    help: 'Its name in the catalog.',
    type: 'text',
  },
  {
    name: 'attribute',
    label: 'Whose answers to show',
    help: 'Its name in the catalog.',
    type: 'text',
  },
  { name: 'count', label: 'How many', type: 'number', min: 2, max: 30 },
  {
    name: 'answers',
    label: 'Only these answers, in this order',
    type: 'rows',
    columns: [
      { name: 'answer', label: 'Answer', type: 'text', required: true },
      { name: 'label', label: 'What to call it', type: 'text' },
      { name: 'picture', label: 'Picture', type: 'text' },
      { name: 'size', label: 'Width of the picture in %', type: 'text' },
    ],
  },
  {
    name: 'without',
    label: 'Answers to leave out, one per line',
    type: 'long-text',
  },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
