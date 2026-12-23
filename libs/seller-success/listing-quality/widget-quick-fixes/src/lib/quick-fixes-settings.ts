import { widgetSettings } from '@marketplace/core/widgets/util';
import { readQuickFixesOptions } from './quick-fixes-options';

/** What the studio asks about “Quick fixes”. */
export const quickfixesSettings = widgetSettings(readQuickFixesOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'What is on the list',
    type: 'rows',
    columns: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'text', required: true },
    ],
  },
]);
