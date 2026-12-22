import { widgetSettings } from '@marketplace/core/widgets/util';
import { readWhatWeDoOptions } from './what-we-do-options';

/** What the studio asks about “What we do”. */
export const whatWeDoSettings = widgetSettings(readWhatWeDoOptions, [
  { name: 'heading', label: 'Heading', type: 'text' },
  {
    name: 'audiences',
    label: 'Who you are there for',
    type: 'rows',
    columns: [
      { name: 'name', label: 'On the button', type: 'text', required: true },
      { name: 'heading', label: 'Heading', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'text', required: true },
      { name: 'points', label: 'Promises', type: 'text', isList: true },
      { name: 'path', label: 'Leads to', type: 'text' },
      { name: 'pathLabel', label: 'On the link', type: 'text' },
    ],
  },
]);
