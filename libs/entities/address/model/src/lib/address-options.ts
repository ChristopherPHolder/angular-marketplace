import type { ChoiceIn, KindChoice } from '@marketplace/core/kinds/util';

export const ADDRESS_USE_OPTIONS = [
  { value: 'delivery', label: 'Delivery', tone: 'primary' },
  { value: 'billing', label: 'Invoices', tone: 'neutral' },
  { value: 'pickup', label: 'Pickup', tone: 'success' },
] as const satisfies readonly KindChoice[];

export type AddressUse = ChoiceIn<typeof ADDRESS_USE_OPTIONS>;
