import { FormStep } from '@marketplace/core/forms/util';
import { VEHICLE_KIND_OPTIONS } from '@marketplace/entities/vehicle/model';

/** What “Add a vehicle” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'plate', label: 'Plate', type: 'text', required: true },
        { name: 'note', label: 'Note', type: 'long-text' },
      ],
    },
  },
  {
    name: 'The details',
    schema: {
      fields: [
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: [...VEHICLE_KIND_OPTIONS],
        },
        {
          name: 'payload',
          label: 'Carries',
          type: 'number',
          required: true,
          min: 0,
        },
        {
          name: 'kilometres',
          label: 'Driven',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'electric', label: 'Electric', type: 'yes-no' },
        {
          name: 'inspectionDueAt',
          label: 'Inspection due',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
