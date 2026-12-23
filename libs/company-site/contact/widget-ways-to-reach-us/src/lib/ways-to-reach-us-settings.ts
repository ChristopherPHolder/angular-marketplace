import { widgetSettings } from '@marketplace/core/widgets/util';
import { readWaysToReachUsOptions } from './ways-to-reach-us-options';

/** What the studio asks about “Ways to reach us”. */
export const waysToReachUsSettings = widgetSettings(readWaysToReachUsOptions, [
  { name: 'heading', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'long-text' },
  {
    name: 'topics',
    label: 'What people come with',
    type: 'rows',
    columns: [
      { name: 'name', label: 'What it is about', type: 'text', required: true },
      { name: 'text', label: 'What to know first', type: 'text' },
      { name: 'path', label: 'The quickest way', type: 'text' },
      { name: 'pathLabel', label: 'What its button says', type: 'text' },
      { name: 'phone', label: 'Phone', type: 'text' },
      { name: 'email', label: 'Email', type: 'text' },
      { name: 'takes', label: 'How long it takes', type: 'text' },
    ],
  },
  {
    name: 'hours',
    label: 'When somebody picks up',
    type: 'rows',
    columns: [
      {
        name: 'weekday',
        label: 'Day, from 1 for Monday to 7 for Sunday',
        type: 'number',
        required: true,
      },
      { name: 'opens', label: 'From', type: 'text', required: true },
      { name: 'closes', label: 'To', type: 'text', required: true },
    ],
  },
]);
