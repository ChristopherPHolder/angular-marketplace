import { widgetSettings } from '@marketplace/core/widgets/util';
import { readNextCollectionOptions } from './next-collection-options';

/** What the studio asks about “Next collection”. */
export const nextcollectionSettings = widgetSettings(
  readNextCollectionOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'What it says', type: 'text' },
    { name: 'link', label: 'Text of the link', type: 'text' },
    { name: 'path', label: 'Where it leads', type: 'text' },
    { name: 'canClose', label: 'Can be closed', type: 'yes-no' },
  ],
);
