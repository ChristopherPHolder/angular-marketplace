import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSupplierConcentrationOptions } from './supplier-concentration-options';

/** What the studio asks about “Supplier concentration”. */
export const supplierconcentrationSettings = widgetSettings(
  readSupplierConcentrationOptions,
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
