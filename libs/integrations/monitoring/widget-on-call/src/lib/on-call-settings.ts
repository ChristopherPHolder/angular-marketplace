import { widgetSettings } from '@marketplace/core/widgets/util';
import { readOnCallOptions } from './on-call-options';

/** What the studio asks about “On call”. */
export const oncallSettings = widgetSettings(readOnCallOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'Rows',
    type: 'rows',
    columns: [
      { name: 'who', label: 'Who', type: 'text', required: true },
      { name: 'role', label: 'Role', type: 'text', required: true },
      { name: 'until', label: 'Until', type: 'text', required: true },
    ],
  },
]);
