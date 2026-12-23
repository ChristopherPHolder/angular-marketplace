import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMyDelegationOptions } from './my-delegation-options';

/** What the studio asks about “My delegation”. */
export const mydelegationSettings = widgetSettings(readMyDelegationOptions, [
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
