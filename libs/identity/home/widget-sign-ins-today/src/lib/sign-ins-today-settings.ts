import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSignInsTodayOptions } from './sign-ins-today-options';

/** What the studio asks about “Sign ins today”. */
export const signinstodaySettings = widgetSettings(readSignInsTodayOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'Points',
    type: 'rows',
    columns: [
      { name: 'label', label: 'Label', type: 'text', required: true },
      { name: 'value', label: 'Value', type: 'number', required: true },
    ],
  },
]);
