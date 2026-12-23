import { DecisionChoice } from '@marketplace/core/processes/ui';
import { FraudVerdict } from '@marketplace/operations/fraud/util';

/** Why, in words for whoever looks at the account next. */
export const VERDICTS: readonly DecisionChoice<FraudVerdict>[] = [
  {
    value: 'fine',
    label: 'Nothing wrong',
    variant: 'primary',
    reasons: [
      {
        value: 'family',
        label: 'A family or flat share',
        words: 'They live together and share a card. Nothing looks wrong.',
      },
      {
        value: 'moved',
        label: 'They moved, or have a new card',
        words: 'New address or card, but the same person as before.',
      },
      {
        value: 'large',
        label: 'A large purchase that makes sense',
        words: 'More than usual, but it fits what they bought.',
      },
    ],
  },
  {
    value: 'watch',
    label: 'Keep an eye on them',
    variant: 'secondary',
    reasons: [
      {
        value: 'unclear',
        label: 'Too early to say',
        words:
          'Odd, but not enough to do something. Look again after the next payment.',
      },
      {
        value: 'asked',
        label: 'We asked them',
        words: 'We asked them who they are, and wait for the answer.',
      },
    ],
  },
  {
    value: 'block',
    label: 'Block the account',
    variant: 'danger',
    reasons: [
      {
        value: 'stolen',
        label: 'The card isn’t theirs',
        words: 'The bank says that the card was stolen.',
      },
      {
        value: 'ring',
        label: 'Several accounts of one person',
        words: 'They use several accounts to get around our rules.',
      },
      {
        value: 'refused',
        label: 'They take money back again and again',
        words: 'They had payments taken back by the bank after things arrived.',
      },
    ],
  },
];
