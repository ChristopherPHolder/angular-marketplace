import { DecisionChoice } from '@marketplace/core/processes/ui';

type Side = 'buyer' | 'seller';

/** What is asked again and again. */
export const QUESTIONS: readonly DecisionChoice<Side>[] = [
  {
    value: 'buyer',
    label: 'Ask the buyer',
    variant: 'secondary',
    reasons: [
      {
        value: 'pictures',
        label: 'For pictures',
        words:
          'Please add pictures that show the problem, one from close by and one of the whole thing.',
      },
      {
        value: 'arrived',
        label: 'Whether it arrived meanwhile',
        words:
          'Has it arrived in the meantime? Please also ask your neighbours, and look for a note from the carrier.',
      },
      {
        value: 'agree',
        label: 'Whether an offer is fine',
        words:
          'The seller offers to give a part of the money back. Is that fine for you?',
      },
    ],
  },
  {
    value: 'seller',
    label: 'Ask the seller',
    variant: 'secondary',
    reasons: [
      {
        value: 'proof',
        label: 'For a proof that it was sent',
        words:
          'Please send us the receipt from the carrier, or the number of the parcel.',
      },
      {
        value: 'condition',
        label: 'What it was like before',
        words:
          'Please show us what it was like before you sent it, and how you packed it.',
      },
      {
        value: 'offer',
        label: 'For an offer',
        words:
          'Can you offer the buyer something, such as a part of the money or another one?',
      },
    ],
  },
];
