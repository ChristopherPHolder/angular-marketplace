import { widgetSettings } from '@marketplace/core/widgets/util';
import { readUnmappedFieldsOptions } from './unmapped-fields-options';

/** What the studio asks about “Unmapped fields”. */
export const unmappedfieldsSettings = widgetSettings(
  readUnmappedFieldsOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'rows',
      label: 'What is on the list',
      type: 'rows',
      columns: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'there', label: 'There', type: 'yes-no', required: true },
      ],
    },
  ],
);
