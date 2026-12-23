import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readExecutiveCasesOptions } from './executive-cases-options';

/** What the studio asks about “Executive cases”. */
export const executivecasesSettings = widgetSettings(
  readExecutiveCasesOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'link', label: 'Text of the link', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
