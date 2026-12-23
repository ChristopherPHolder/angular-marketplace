import { FormStep } from '@marketplace/core/forms/util';

/** What “Announce a shipment” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Announce a shipment',
    schema: {
      fields: [
        {
          name: 'orderNumber',
          label: 'Order number',
          type: 'text',
          required: true,
        },
        { name: 'carrier', label: 'Carrier', type: 'text', required: true },
        { name: 'trackingNumber', label: 'Tracking number', type: 'text' },
        { name: 'arrives', label: 'Arrives on', type: 'date', required: true },
        { name: 'parcels', label: 'Parcels', type: 'number', min: 1, max: 500 },
      ],
    },
  },
];
