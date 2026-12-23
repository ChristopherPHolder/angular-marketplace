import { widgetSettings } from '@marketplace/core/widgets/util';
import { readUnitExceptionsOptions } from './unit-exceptions-options';

/** What the studio asks about “Unit exceptions”. */
export const unitexceptionsSettings = widgetSettings(
  readUnitExceptionsOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'rows',
      label: 'Rows',
      type: 'rows',
      columns: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'rule', label: 'Rule', type: 'text', required: true },
        { name: 'instead', label: 'Instead', type: 'text', required: true },
      ],
    },
  ],
);
