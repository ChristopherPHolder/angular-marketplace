import type { FormValues } from '@marketplace/core/forms/util';
import {
  ORDER_DELIVERY_MODE_OPTIONS,
  Order,
  OrderDeliveryMode,
} from '@marketplace/entities/order/model';
import {
  PAYMENT_METHOD_OPTIONS,
  PaymentMethod,
} from '@marketplace/entities/payment/model';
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

/** The money is there at once. A bank takes a few days. */
export const isPaidAtOnce = (method: PaymentMethod): boolean =>
  method !== 'bank-transfer';

/** Forms and markets name a way to pay the way people read it, such as `Bank transfer`. */
export const methodNamed = (label: unknown): PaymentMethod =>
  PAYMENT_METHOD_OPTIONS.find((one) => one.label === label)?.value ?? 'card';

/** Those a seller has to know about, and an order has no field for. */
const FOR_THE_SELLER: Readonly<Record<string, string>> = {
  taxNumber: 'Tax number',
  giftMessage: 'A message with the gift',
};

/** What the form of a market asked, by the names of its questions. */
export function readAnswers(answers: FormValues): CheckoutAnswers {
  const text = (name: string) => String(answers[name] ?? '').trim();
  const [street, delivery] = [text('streetNumber'), answers['shouldCome']];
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
    deliveryMode:
      ORDER_DELIVERY_MODE_OPTIONS.find(({ label }) => label === delivery)
        ?.value ?? (street ? 'parcel' : 'digital'),
    method: methodNamed(answers['wantPay']),
    ...(note && { note }),
  };
}
