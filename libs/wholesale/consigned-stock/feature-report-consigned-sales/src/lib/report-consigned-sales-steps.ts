import { FormStep } from '@marketplace/core/forms/util';

/** What “Report consigned sales” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Sales',
    schema: {
      fields: [
        {
          name: 'consignmentNumber',
          label: 'Consignment number',
          type: 'text',
          required: true,
        },
        {
          name: 'piecesSold',
          label: 'Pieces sold',
          type: 'number',
          required: true,
          min: 1,
          max: 10000,
        },
        { name: 'soldUp', label: 'Sold up to', type: 'date', required: true },
      ],
    },
  },
  {
    name: 'Remarks',
    schema: {
      fields: [
        {
          name: 'damagedMissingPieces',
          label: 'Damaged or missing pieces',
          type: 'long-text',
        },
      ],
    },
  },
];
