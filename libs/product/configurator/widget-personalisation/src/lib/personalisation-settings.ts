import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPersonalisationOptions } from './personalisation-options';

/** What the studio asks about “Personalisation”. */
export const personalisationSettings = widgetSettings(
  readPersonalisationOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'What it says above the form', type: 'text' },
    { name: 'submit', label: 'Text of the button', type: 'text' },
    { name: 'thanks', label: 'What it says afterwards', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
