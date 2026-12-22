import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPrinciplesOptions } from './principles-options';

/** What the studio asks about “Principles”. */
export const principlesSettings = widgetSettings(readPrinciplesOptions, [
  { name: 'heading', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'long-text' },
  {
    name: 'principles',
    label: 'Principles',
    type: 'rows',
    columns: [
      { name: 'title', label: 'Principle', type: 'text', required: true },
      { name: 'text', label: 'Why', type: 'text', required: true },
      { name: 'does', label: 'What you do', type: 'text', required: true },
      {
        name: 'never',
        label: 'What you don’t do',
        type: 'text',
        required: true,
      },
    ],
  },
]);
