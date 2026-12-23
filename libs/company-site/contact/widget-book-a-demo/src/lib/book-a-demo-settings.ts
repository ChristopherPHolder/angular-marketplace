import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBookADemoOptions } from './book-a-demo-options';

/** What the studio asks about “Book a demo”. */
export const bookADemoSettings = widgetSettings(readBookADemoOptions, [
  { name: 'heading', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'long-text' },
  { name: 'opens', label: 'From', type: 'text' },
  { name: 'closes', label: 'To', type: 'text' },
  {
    name: 'minutes',
    label: 'How long it takes',
    type: 'number',
    min: 10,
    max: 240,
  },
  {
    name: 'days',
    label: 'How many days to choose from',
    type: 'number',
    min: 1,
    max: 30,
  },
  {
    name: 'notice',
    label: 'Hours you need to prepare',
    type: 'number',
    min: 0,
    max: 336,
  },
  {
    name: 'topics',
    label: 'What people can ask to see',
    type: 'long-text',
    help: 'One per line',
  },
]);
