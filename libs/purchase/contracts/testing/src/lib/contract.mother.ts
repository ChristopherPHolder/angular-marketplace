import {
  CONTRACT_RULES,
  MyContract,
} from '@marketplace/purchase/contracts/util';

const euros = (amount: number) => ({ amount, currency: 'EUR' });

const contract: MyContract = {
  id: 'demo:7',
  number: '1024',
  madeAt: '2026-03-09T12:00:00Z',
  side: 'buyer',
  seller: { name: 'Harbour Bikes', address: ['Westford'] },
  buyer: { name: 'Ada Buyer', address: ['Quay 4', '1020 Eastmere'] },
  items: [
    {
      name: 'City bike',
      quantity: 1,
      price: euros(400),
      facts: [
        { label: 'Gears', value: '8' },
        { label: 'Frame', value: '52 cm' },
      ],
    },
  ],
  delivery: euros(0),
  total: euros(400),
  handover: 'pickup',
  handoverOn: '2026-03-12',
  terms: CONTRACT_RULES.standard,
  additions: [],
  signatures: [
    {
      side: 'seller',
      name: 'Ben Harbour',
      place: 'Westford',
      signedAt: '2026-03-09T12:00:00Z',
    },
  ],
  isOpen: true,
};

/** A bike somebody picks up. Its seller has signed, its buyer hasn’t yet. */
export const contractMother = {
  build: (changes: Partial<MyContract> = {}): MyContract => ({
    ...contract,
    ...changes,
  }),
  /** By both. */
  signed: (changes: Partial<MyContract> = {}): MyContract => ({
    ...contract,
    signatures: [
      ...contract.signatures,
      {
        side: 'buyer',
        name: 'Ada Buyer',
        place: 'Eastmere',
        signedAt: '2026-03-10T12:00:00Z',
      },
    ],
    ...changes,
  }),
};
