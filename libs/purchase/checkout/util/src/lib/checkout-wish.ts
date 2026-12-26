import type { CheckoutRules } from '@marketplace/core/configuration/util';
import type { FormValues } from '@marketplace/core/forms/util';
import { paymentsFor } from '@marketplace/core/selling/util';
import {
  ORDER_DELIVERY_MODE_OPTIONS,
  Order,
  OrderDeliveryMode,
} from '@marketplace/entities/order/model';
import {
  PAYMENT_METHOD_OPTIONS,
  PaymentMethod,
} from '@marketplace/entities/payment/model';
import type { DeliveryWish } from '@marketplace/entities/listing/model';
import type { BagLine } from '@marketplace/purchase/bag/util';

/** Where it goes. */
export interface CheckoutAddress {
  readonly recipient: string;
  readonly extra?: string;
  readonly street: string;
  readonly postalCode: string;
  readonly city: string;
  readonly country?: string;
  readonly phone?: string;
}

/** What somebody answered at the checkout. */
export interface CheckoutAnswers {
  /** Nothing, where the market doesn’t ask: a course needs none. */
  readonly address?: CheckoutAddress;
  readonly deliveryMode: OrderDeliveryMode;
  readonly method: PaymentMethod;
  readonly note?: string;
}

/**
 * What somebody sends when they pay. There are no prices in it: the server knows
 * them, and its answer says what it came to.
 */
export interface CheckoutWish extends CheckoutAnswers {
  /** What is in the bag. */
  readonly lines?: readonly BagLine[];
  /** Or what two people agreed on. */
  readonly offerId?: string;
  /** Or what they won in an auction. */
  readonly bidId?: string;
}

/** One order for each seller. */
export interface CheckoutAnswer {
  readonly orders: readonly Order[];
}

/** For an order that is there already, and waits for its money. */
export interface OrderPaymentWish {
  readonly orderId: string;
  readonly method: PaymentMethod;
}

/** Whoever buys without an account. The address is only for this order. */
export interface Guest {
  readonly name: string;
  readonly email: string;
  readonly phone?: string;
}

/** An offer or a bid belongs to somebody with an account, so a guest has only a bag. */
export interface GuestWish extends CheckoutAnswers {
  readonly guest: Guest;
  readonly lines: readonly BagLine[];
}

export interface GuestAnswer extends CheckoutAnswer {
  /** Whoever has it can look at these orders. Nobody can guess it. */
  readonly key: string;
}

/** What belongs to such a key. */
export interface GuestOrdersAnswer extends CheckoutAnswer {
  /** They are in the account of whoever asks. */
  readonly isYours: boolean;
}

/** A market that doesn't say anything sells to guests. */
export const sellsToGuests = ({ guests = true }: CheckoutRules = {}): boolean =>
  guests;

/** The money is there at once. A bank takes a few days. */
export const isPaidAtOnce = (method: PaymentMethod): boolean =>
  method !== 'bank-transfer';

/** Forms and markets name a way to pay the way people read it, such as `Bank transfer`. */
export const methodNamed = (label: unknown): PaymentMethod =>
  PAYMENT_METHOD_OPTIONS.find((one) => one.label === label)?.value ?? 'card';

export const labelOf = (method: PaymentMethod): string | undefined =>
  PAYMENT_METHOD_OPTIONS.find(({ value }) => value === method)?.label;

/** For an order that waits for a transfer: the ways that don't make it wait again. */
export const waysToPayNow = (rules: CheckoutRules = {}) =>
  paymentsFor(rules, { isGuest: false }).filter(({ value }) =>
    isPaidAtOnce(methodNamed(value)),
  );

/** Those a seller has to know about, and an order has no field for. */
const FOR_THE_SELLER: Readonly<Record<string, string>> = {
  taxNumber: 'Tax number',
  giftMessage: 'A message with the gift',
};

/** Who it is, from the same form. */
export function readGuest(answers: FormValues): Guest {
  const [name, email, phone] = ['fullName', 'eMail', 'phone'].map((one) =>
    String(answers[one] ?? '').trim(),
  );
  return { name, email, ...(phone && { phone }) };
}

/** What people can do about it: another country, or without it. */
export const NOT_SENT_THERE = 'The seller doesn’t send this to your country';

/**
 * Where it goes and how, as far as somebody has answered. A form that asks for
 * an address sends a parcel until they choose something else.
 */
export function deliveryWish(
  answers: FormValues,
  isSent: boolean,
): DeliveryWish {
  const country = String(answers['country'] ?? '');
  return { mode: modeIn(answers, isSent), ...(country && { country }) };
}

const modeIn = (answers: FormValues, isSent: boolean): OrderDeliveryMode =>
  ORDER_DELIVERY_MODE_OPTIONS.find(
    ({ label }) => label === answers['shouldCome'],
  )?.value ?? (isSent ? 'parcel' : 'digital');

/** What the form of a market asked, by the names of its questions. */
export function readAnswers(answers: FormValues): CheckoutAnswers {
  const text = (name: string) => String(answers[name] ?? '').trim();
  const street = text('streetNumber');
  const more = Object.entries(FOR_THE_SELLER)
    .filter(([name]) => text(name))
    .map(([name, label]) => `${label}: ${text(name)}`);
  const note = [text('noteDriver'), ...more].filter(Boolean).join('\n');
  const [extra, country, phone] = ['companyName', 'country', 'phone'].map(text);
  return {
    ...(street && {
      address: {
        recipient: text('fullName'),
        street,
        postalCode: text('postalCode'),
        city: text('city'),
        ...(extra && { extra }),
        ...(country && { country }),
        ...(phone && { phone }),
      },
    }),
    deliveryMode: modeIn(answers, Boolean(street)),
    method: methodNamed(answers['wantPay']),
    ...(note && { note }),
  };
}
