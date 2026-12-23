import { Money } from '@marketplace/toolkit/money';
import { SalesContract } from './sales-contract';

/** A sentence in English, and what goes into it. Whoever shows it translates both. */
export interface Sentence {
  readonly text: string;
  readonly values?: Readonly<Record<string, SentenceValue>>;
}

export type SentenceValue =
  | string
  | number
  | { readonly money: Money }
  | { readonly day: string };

export interface Clause {
  readonly title: string;
  readonly sentences: readonly Sentence[];
}

/** What a sale is about, in words both of them understand. */
export function clausesOf(contract: SalesContract): readonly Clause[] {
  return [
    sold(contract),
    price(contract),
    handover(contract),
    ownership(contract),
    faults(contract),
    ...changeOfMind(contract),
    ...agreedAsWell(contract),
  ];
}

const sold = ({ seller, buyer, items }: SalesContract): Clause => ({
  title: 'What is sold',
  sentences: [
    {
      text: '{seller} sells to {buyer}:',
      values: { seller: seller.name, buyer: buyer.name },
    },
    ...items.map(({ name, quantity, price }) => ({
      text: '{quantity} × {name}, {price} each',
      values: { quantity, name, price: { money: price } },
    })),
  ],
});

const price = ({ total, delivery, terms }: SalesContract): Clause => ({
  title: 'What it costs',
  sentences: [
    {
      text: 'The buyer pays {total}.',
      values: { total: { money: total } },
    },
    ...(delivery.amount > 0
      ? [
          {
            text: '{delivery} of it is for the delivery.',
            values: { delivery: { money: delivery } },
          },
        ]
      : []),
    terms.payWithin > 0
      ? {
          text: 'The money is due {days} days after both have signed.',
          values: { days: terms.payWithin },
        }
      : { text: 'The money is due when both have signed.' },
  ],
});

const HANDOVER: Readonly<Record<SalesContract['handover'], string>> = {
  parcel:
    'The seller sends it well packed. If it breaks on the way, that is up to the seller.',
  freight:
    'The seller has it brought to the buyer. Until it is unloaded, the seller answers for it.',
  pickup:
    'The buyer picks it up, and looks at it before taking it along. From then on the buyer answers for it.',
  digital: 'The buyer gets it by e-mail, as soon as it is paid.',
};

const handover = ({ handover, handoverOn }: SalesContract): Clause => ({
  title: 'How it gets to the buyer',
  sentences: [
    { text: HANDOVER[handover] },
    ...(handoverOn
      ? [
          {
            text: 'Both expect that on {day}.',
            values: { day: { day: handoverOn } },
          },
        ]
      : []),
  ],
});

const ownership = ({ seller }: SalesContract): Clause => ({
  title: 'Whose it is',
  sentences: [
    {
      text: '{seller} may sell it: it belongs to nobody else, and no bank has a claim to it.',
      values: { seller: seller.name },
    },
    { text: 'It belongs to the buyer once all of it is paid.' },
  ],
});

const faults = ({ terms, items }: SalesContract): Clause => {
  const facts = items.flatMap((item) => item.facts);
  return {
    title: 'If something is wrong with it',
    sentences: [
      ...(facts.length
        ? [
            {
              text: 'It is as the seller described it, above all in what is listed on this page.',
            },
          ]
        : [{ text: 'It is as the seller described it.' }]),
      terms.warrantyMonths > 0
        ? {
            text: 'The seller answers for faults that were there before, for {months} months.',
            values: { months: terms.warrantyMonths },
          }
        : {
            text: 'It is sold as seen. The seller only answers for faults they knew about and didn’t mention.',
          },
    ],
  };
};

/** Only for what somebody bought without having seen it. */
const changeOfMind = ({ handover, terms }: SalesContract): Clause[] =>
  terms.returnDays > 0 && ['parcel', 'freight'].includes(handover)
    ? [
        {
          title: 'If the buyer changes their mind',
          sentences: [
            {
              text: 'The buyer may send it back within {days} days, and gets the money back.',
              values: { days: terms.returnDays },
            },
          ],
        },
      ]
    : [];

const agreedAsWell = ({ additions }: SalesContract): Clause[] =>
  additions.length
    ? [
        {
          title: 'What they agreed on as well',
          sentences: additions.map(({ text }) => ({ text })),
        },
      ]
    : [];
