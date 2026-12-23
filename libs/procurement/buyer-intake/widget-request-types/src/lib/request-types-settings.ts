import { widgetSettings } from '@marketplace/core/widgets/util';
import { readRequestTypesOptions } from './request-types-options';

/** What the studio asks about “Request types”. */
export const requesttypesSettings = widgetSettings(readRequestTypesOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'Rows',
    type: 'rows',
    columns: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'days', label: 'Days', type: 'number', required: true },
      { name: 'who', label: 'Who', type: 'text', required: true },
    ],
  },
]);
