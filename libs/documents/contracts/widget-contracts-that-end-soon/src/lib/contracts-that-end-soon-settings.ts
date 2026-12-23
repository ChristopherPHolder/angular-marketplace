import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readContractsThatEndSoonOptions } from './contracts-that-end-soon-options';

/** What the studio asks about “Contracts that end soon”. */
export const contractsthatendsoonSettings = widgetSettings(
  readContractsThatEndSoonOptions,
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
