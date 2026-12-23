import { widgetSettings } from '@marketplace/core/widgets/util';
import { readExternalSharesOptions } from './external-shares-options';

/** What the studio asks about “External shares”. */
export const externalsharesSettings = widgetSettings(
  readExternalSharesOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'rows',
      label: 'Rows',
      type: 'rows',
      columns: [
        { name: 'report', label: 'Report', type: 'text', required: true },
        { name: 'with', label: 'With', type: 'text', required: true },
        { name: 'until', label: 'Until', type: 'text', required: true },
      ],
    },
  ],
);
