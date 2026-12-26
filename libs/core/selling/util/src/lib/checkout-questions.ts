import { FieldSchema } from '@marketplace/core/forms/util';
import { COUNTRIES } from '@marketplace/core/localization/util';
import { CheckoutStep } from '@marketplace/core/configuration/util';

/** Something a checkout can ask. */
export type CheckoutField = FieldSchema & {
  /** Nobody can buy without it, so no market can leave it out. */
  readonly isNeeded?: boolean;
  /** Whoever signed in said it before. */
  readonly onlyGuests?: boolean;
};

export interface PaymentWay {
  readonly value: string;
  readonly label: string;
  /** Somebody has to be known for it. */
  readonly needsAccount?: boolean;
}

export const PAYMENT_WAYS: readonly PaymentWay[] = [
  { value: 'Card', label: 'Card' },
  { value: 'Bank transfer', label: 'Bank transfer' },
  { value: 'Wallet', label: 'Wallet' },
  { value: 'Installments', label: 'Installments', needsAccount: true },
];

/** Everything a checkout can ask, in the order it usually does. */
export const CHECKOUT_QUESTIONS: readonly CheckoutField[] = [
  {
    name: 'eMail',
    label: 'E-mail',
    type: 'email',
    required: true,
    isNeeded: true,
    onlyGuests: true,
    autocomplete: 'email',
  },
  {
    name: 'fullName',
    label: 'Full name',
    type: 'text',
    required: true,
    isNeeded: true,
    autocomplete: 'name',
  },
  {
    name: 'companyName',
    label: 'Company',
    type: 'text',
    autocomplete: 'organization',
  },
  { name: 'taxNumber', label: 'Tax number', type: 'text' },
  {
    name: 'streetNumber',
    label: 'Street and number',
    type: 'text',
    required: true,
    autocomplete: 'street-address',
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
    name: 'shouldCome',
    label: 'How should it come?',
    type: 'choice',
    required: true,
    options: ['Parcel', 'Freight', 'Pickup'].map((value) => ({
      value,
      label: value,
    })),
  },
  { name: 'noteDriver', label: 'Note for the driver', type: 'long-text' },
  { name: 'giftMessage', label: 'A message with the gift', type: 'long-text' },
  {
    name: 'wantPay',
    label: 'How do you want to pay?',
    type: 'choice',
    required: true,
    isNeeded: true,
    options: PAYMENT_WAYS,
  },
  {
    name: 'iAgreeTerms',
    label: 'I agree to the terms',
    type: 'yes-no',
    required: true,
    isNeeded: true,
  },
];

const step = (name: string, ...questions: readonly string[]): CheckoutStep => ({
  name,
  asks: questions.map((question) => {
    const known = CHECKOUT_QUESTIONS.find(({ name }) => name === question);
    return { name: question, ...(known?.required && { required: true }) };
  }),
});

/** What people go through in a market that doesn't say anything else. */
export const USUAL_STEPS: readonly CheckoutStep[] = [
  step('You', 'eMail'),
  step(
    'Address',
    'fullName',
    'streetNumber',
    'postalCode',
    'city',
    'country',
    'phone',
  ),
  step('Delivery', 'shouldCome', 'noteDriver'),
  step('Payment', 'wantPay', 'iAgreeTerms'),
];

/** Shorter: who doesn't want an account wants to be done. */
export const USUAL_GUEST_STEPS: readonly CheckoutStep[] = [
  step('You', 'eMail', 'fullName', 'phone'),
  step(
    'Address',
    'streetNumber',
    'postalCode',
    'city',
    'country',
    'shouldCome',
  ),
  step('Payment', 'wantPay', 'iAgreeTerms'),
];
