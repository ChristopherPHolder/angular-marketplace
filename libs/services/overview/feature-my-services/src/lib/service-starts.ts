import { IconName } from '@marketplace/design-system/icon';

/** What a market can do for people, and where each one begins. */
export const SERVICE_STARTS: readonly {
  readonly module: string;
  readonly path: string;
  readonly label: string;
  readonly text: string;
  readonly icon: IconName;
}[] = [
  {
    module: 'services/finance',
    path: 'services/finance',
    label: 'Pay it over time',
    text: 'Compare banks and ways to pay back',
    icon: 'wallet',
  },
  {
    module: 'services/insurance',
    path: 'services/insurance',
    label: 'Insure it',
    text: 'See what each cover includes, and what it costs',
    icon: 'shield',
  },
  {
    module: 'services/inspections',
    path: 'services/inspections',
    label: 'Have it checked',
    text: 'Somebody looks at it before you pay',
    icon: 'eye',
  },
  {
    module: 'services/transport',
    path: 'services/transport',
    label: 'Have it moved',
    text: 'From door to door, with the price at once',
    icon: 'truck',
  },
  {
    module: 'services/valuation',
    path: 'services/valuation',
    label: 'What is it worth?',
    text: 'A price that fits what others paid',
    icon: 'chart',
  },
  {
    module: 'services/paperwork',
    path: 'services/paperwork',
    label: 'Leave the forms to us',
    text: 'What you need, and when it is done',
    icon: 'file',
  },
];
