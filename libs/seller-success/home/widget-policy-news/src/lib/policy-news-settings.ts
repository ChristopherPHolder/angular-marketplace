import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPolicyNewsOptions } from './policy-news-options';

/** What the studio asks about “Policy news”. */
export const policynewsSettings = widgetSettings(readPolicyNewsOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'topics',
    label: 'Topics',
    type: 'rows',
    columns: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'text', required: true },
    ],
  },
]);
