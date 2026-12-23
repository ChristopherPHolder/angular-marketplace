import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPoliciesToConfirmOptions } from './policies-to-confirm-options';

/** What the studio asks about “Policies to confirm”. */
export const policiestoconfirmSettings = widgetSettings(
  readPoliciesToConfirmOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
