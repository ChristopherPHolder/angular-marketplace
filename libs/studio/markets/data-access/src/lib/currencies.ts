import { Choice } from './building-blocks';

/** What a market can count in. */
export const CURRENCIES: readonly Choice[] = [
  { value: 'EUR', label: 'Euro' },
  { value: 'USD', label: 'US dollar' },
  { value: 'GBP', label: 'British pound' },
  { value: 'CHF', label: 'Swiss franc' },
  { value: 'SEK', label: 'Swedish krona' },
  { value: 'DKK', label: 'Danish krone' },
  { value: 'NOK', label: 'Norwegian krone' },
  { value: 'PLN', label: 'Polish zloty' },
  { value: 'CZK', label: 'Czech koruna' },
  { value: 'MXN', label: 'Mexican peso' },
  { value: 'CAD', label: 'Canadian dollar' },
  { value: 'AUD', label: 'Australian dollar' },
  { value: 'JPY', label: 'Japanese yen' },
];
