import { widgetSettings } from '@marketplace/core/widgets/util';
import { readEscrowExplainerOptions } from './escrow-explainer-options';

/** What the studio asks about “Escrow explainer”. */
export const escrowexplainerSettings = widgetSettings(
  readEscrowExplainerOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'steps',
      label: 'Steps',
      type: 'rows',
      columns: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'text', label: 'Text', type: 'text', required: true },
      ],
    },
  ],
);
