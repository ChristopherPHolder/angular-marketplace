import { widgetSettings } from '@marketplace/core/widgets/util';
import { INSPECTION_PLANS } from '@marketplace/services/inspections/util';
import { readInspectionOfferOptions } from './inspection-offer-options';

/** What the studio asks about “Inspection offer”. */
export const inspectionOfferSettings = widgetSettings(
  readInspectionOfferOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'plan',
      label: 'How thoroughly?',
      type: 'choice',
      options: INSPECTION_PLANS.map(({ id, name }) => ({
        value: id,
        label: name,
      })),
    },
  ],
);
