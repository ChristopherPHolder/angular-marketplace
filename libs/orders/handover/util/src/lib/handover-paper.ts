import type {
  ContractDocument,
  HandoverFormDocument,
} from '@marketplace/core/documents/util';
import type { Order } from '@marketplace/entities/order/model';
import type { HandoverRecord } from './handover-record';

const SIGNATURES = ['Seller', 'Buyer'];

const basics = (order: Order, day: string) => ({
  number: order.number,
  date: day,
  seller: { name: order.sellerName, address: [] },
  customer: { name: order.buyerName, address: [] },
});

const subjectOf = ({ lines }: Order) =>
  lines.map(({ listingName }) => listingName).join(', ');

/** The form both keep: what changed hands, and what it looked like. */
export function handoverPaper(
  order: Order,
  { readings, damage }: HandoverRecord,
  day: string,
): HandoverFormDocument {
  return {
    ...basics(order, day),
    subject: subjectOf(order),
    items: order.lines.map(({ listingName, quantity }) => ({
      label: listingName,
      quantity,
    })),
    readings: readings.length ? readings : undefined,
    damage: damage.map(({ words }) => words),
    signatures: SIGNATURES,
  };
}

/** Who owns it from now on. */
export interface NewOwner {
  readonly name: string;
  readonly address: string;
  readonly day: string;
  readonly registration?: string;
}

/** @param say puts words into the language of whoever reads it */
export function transferPaper(
  order: Order,
  owner: NewOwner,
  say: (text: string, params?: Readonly<Record<string, string>>) => string,
): ContractDocument {
  const thing = subjectOf(order);
  return {
    ...basics(order, owner.day),
    customer: { name: owner.name, address: [owner.address] },
    title: say('Transfer of ownership'),
    facts: owner.registration
      ? [{ label: 'Registration number', value: owner.registration }]
      : undefined,
    clauses: [
      {
        title: say('What changes hands'),
        text: say(
          '{seller} gives {thing} to {buyer}, who owns it from the day below.',
          { seller: order.sellerName, thing, buyer: owner.name },
        ),
      },
      {
        title: say('It is paid'),
        text: say(
          'The price was paid with order {number}. Nobody else has a claim to it.',
          { number: order.number },
        ),
      },
      {
        title: say('What both agree on'),
        text: say(
          'The handover form of the same day says what it looked like. It belongs to this paper.',
        ),
      },
    ],
    signatures: SIGNATURES,
  };
}
