import type { Claim, ClaimReason } from '@marketplace/entities/claim/model';

/** What a seller can say. Our server does everything that follows from it. */
export type AnswerKind =
  | 'refund'
  | 'partial-refund'
  | 'replacement'
  | 'decline';

export interface ReturnAnswer {
  readonly kind: AnswerKind;
  /** Only for a part of the money. */
  readonly amount?: number;
  readonly words: string;
  readonly backInStock?: readonly string[];
}

export interface AnswerChoice {
  readonly kind: AnswerKind;
  readonly label: string;
  /** What happens then, so that nobody is surprised. */
  readonly then: string;
  /** The buyer asked for this. */
  readonly isWish: boolean;
}

const CHOICES: readonly Omit<AnswerChoice, 'isWish'>[] = [
  {
    kind: 'refund',
    label: 'Give the money back',
    then: 'We send it back at once, and take it out of your next payout.',
  },
  {
    kind: 'partial-refund',
    label: 'Give a part back',
    then: 'They keep it, and get a part of the money.',
  },
  {
    kind: 'replacement',
    label: 'Send another one',
    then: 'A new parcel waits for you under shipping labels.',
  },
  {
    kind: 'decline',
    label: 'Say no',
    then: 'They can ask us to look at it. Then we decide.',
  },
];

/** What the buyer wishes comes first. */
export function answerChoices({
  wish,
}: Pick<Claim, 'wish'>): readonly AnswerChoice[] {
  return CHOICES.map((choice) => ({
    ...choice,
    isWish: choice.kind === wish,
  })).toSorted((one, other) => Number(other.isWish) - Number(one.isWish));
}

const WORDS: Readonly<Record<AnswerKind, string>> = {
  refund:
    'Hello {name}, I’m sorry about that. You get all of your money back within three days.',
  'partial-refund':
    'Hello {name}, I’m sorry about that. Please keep it: you get {amount} back within three days.',
  replacement:
    'Hello {name}, I’m sorry about that. Another one is on its way to you.',
  decline:
    'Hello {name}, I looked at it carefully. I can’t take it back, because …',
};

/** A start for what the buyer reads, in English for the `text` pipe. */
export const wordsFor = (kind: AnswerKind): string => WORDS[kind];

/** Nobody buys broken things a second time. */
export function canBeSoldAgain(reason: ClaimReason): boolean {
  return reason === 'changed-mind' || reason === 'not-as-described';
}

/** What is wrong with it is usually worth this much. In percent. */
export const PARTS: readonly number[] = [10, 25, 50];

export function partOf({ amount }: Pick<Claim, 'amount'>, percent: number) {
  return Math.round(amount.amount * percent) / 100;
}

/** Why this answer can’t be sent yet, in English. */
export function answerProblem(
  { kind, amount, words }: ReturnAnswer,
  claim: Pick<Claim, 'amount'>,
): string | undefined {
  if (kind === 'partial-refund') {
    if (!amount || amount <= 0) return 'Say how much they get back';
    if (amount >= claim.amount.amount)
      return 'That is everything. Give all of the money back instead.';
  }
  if (!words.trim()) return 'Write them a few words';
  if (words.includes('…')) return 'Finish the sentence with your reason';
  return undefined;
}
