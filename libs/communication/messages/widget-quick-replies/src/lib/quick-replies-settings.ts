import { widgetSettings } from '@marketplace/core/widgets/util';
import { readQuickRepliesOptions } from './quick-replies-options';

/** What the studio asks about “Quick replies”. */
export const quickRepliesSettings = widgetSettings(readQuickRepliesOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'tags',
    label: 'What to name',
    type: 'rows',
    columns: [{ name: 'name', label: 'Name', type: 'text', required: true }],
  },
]);
