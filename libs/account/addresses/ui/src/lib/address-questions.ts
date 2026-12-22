import { FormSchema } from '@marketplace/core/forms/util';
import { ADDRESS_USE_OPTIONS } from '@marketplace/entities/address/model';

/** Where parcels can go. The code is what every source understands. */
const COUNTRIES = [
  { value: 'AT', label: 'Austria' },
  { value: 'BE', label: 'Belgium' },
  { value: 'CH', label: 'Switzerland' },
  { value: 'DE', label: 'Germany' },
  { value: 'ES', label: 'Spain' },
  { value: 'FR', label: 'France' },
  { value: 'GB', label: 'United Kingdom' },
  { value: 'IT', label: 'Italy' },
  { value: 'NL', label: 'Netherlands' },
  { value: 'PT', label: 'Portugal' },
];

/** What an address needs, in the order people write it. */
export const ADDRESS_QUESTIONS: FormSchema = {
  fields: [
    {
      name: 'label',
      label: 'What you call it',
      type: 'text',
      required: true,
      max: 40,
      help: 'Such as home, work or the summer house',
    },
    {
      name: 'recipient',
      label: 'Full name',
      type: 'text',
      required: true,
      autocomplete: 'name',
    },
    {
      name: 'street',
      label: 'Street and number',
      type: 'text',
      required: true,
      autocomplete: 'address-line1',
    },
    {
      name: 'extra',
      label: 'Floor, company or c/o',
      type: 'text',
      autocomplete: 'address-line2',
    },
    {
      name: 'postalCode',
      label: 'Postal code',
      type: 'text',
      required: true,
      autocomplete: 'postal-code',
    },
    {
      name: 'city',
      label: 'City',
      type: 'text',
      required: true,
      autocomplete: 'address-level2',
    },
    {
      name: 'country',
      label: 'Country',
      type: 'choice',
      required: true,
      options: COUNTRIES,
      autocomplete: 'country',
    },
    { name: 'phone', label: 'Phone', type: 'phone', autocomplete: 'tel' },
    {
      name: 'use',
      label: 'Used for',
      type: 'choice',
      required: true,
      options: ADDRESS_USE_OPTIONS,
    },
    {
      name: 'instructions',
      label: 'Note for the driver',
      type: 'long-text',
      max: 200,
    },
    { name: 'preferred', label: 'Suggest this one first', type: 'yes-no' },
  ],
};
