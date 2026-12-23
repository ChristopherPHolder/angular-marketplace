import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMarginWarningsOptions } from './margin-warnings-options';

/** What the studio asks about “Margin warnings”. */
export const marginwarningsSettings = widgetSettings(
  readMarginWarningsOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'What it says', type: 'text' },
    { name: 'link', label: 'Text of the link', type: 'text' },
    { name: 'path', label: 'Where it leads', type: 'text' },
    { name: 'canClose', label: 'Can be closed', type: 'yes-no' },
  ],
);
