import { FormStep, FormValues } from '@marketplace/core/forms/util';
import { NewOwner } from '@marketplace/orders/handover/util';

/** Who it belongs to from now on, and what the office needs to know. */
export const NEW_OWNER_STEPS: readonly FormStep[] = [
  {
    name: 'New owner',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Full name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        {
          name: 'address',
          label: 'Address',
          type: 'text',
          required: true,
          autocomplete: 'street-address',
        },
      ],
    },
  },
  {
    name: 'Handover',
    schema: {
      fields: [
        {
          name: 'day',
          label: 'Day of the handover',
          type: 'date',
          required: true,
        },
        {
          name: 'registration',
          label: 'Registration number',
          help: 'For cars, boats, machines and homes. It stands in the papers.',
          type: 'text',
        },
      ],
    },
  },
];

export function toNewOwner(answers: FormValues): NewOwner {
  const words = (name: string) => String(answers[name] ?? '').trim();
  return {
    name: words('name'),
    address: words('address'),
    day: words('day'),
    registration: words('registration') || undefined,
  };
}
