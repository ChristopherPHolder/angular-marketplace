import { widgetSettings } from '@marketplace/core/widgets/util';
import { readFeatureFinderOptions } from './feature-finder-options';

/** What the studio asks about “Feature finder”. */
export const featureFinderSettings = widgetSettings(readFeatureFinderOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'questions',
    label: 'Questions, with answers from little to much',
    type: 'rows',
    columns: [
      { name: 'text', label: 'Text', type: 'text', required: true },
      {
        name: 'answers',
        label: 'Answers',
        type: 'text',
        required: true,
        isList: true,
      },
    ],
  },
  {
    name: 'advice',
    label: 'Advice, from little to much',
    type: 'rows',
    columns: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'text', required: true },
    ],
  },
]);
