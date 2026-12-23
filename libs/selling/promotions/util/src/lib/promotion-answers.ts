import type {
  Promotion,
  PromotionDraft,
} from '@marketplace/entities/promotion/model';
import {
  Day,
  DayRange,
  addDays,
  daysBetween,
  toDay,
} from '@marketplace/toolkit/dates';

/** What a seller can give. Bundles and rewards are up to the market. */
export type GivenKind = 'percentage' | 'amount' | 'free-delivery';

/** A promotion the way somebody fills it in. */
export interface PromotionAnswers {
  readonly name: string;
  readonly kind: GivenKind;
  readonly percentage: number | null;
  readonly amount: number | null;
  readonly needsCode: boolean;
  readonly code: string;
  readonly minimum: number | null;
  readonly limit: number | null;
  readonly days: DayRange | null;
  readonly terms: string;
}

/** Why it can't go out like this, by the field that says so. */
export type PromotionProblems = Partial<Record<keyof PromotionAnswers, string>>;

const TWO_WEEKS = 13;
const DAY_START = 'T00:00:00.000Z';
const DAY_END = 'T23:59:59.000Z';

export function newPromotionAnswers(today: Day): PromotionAnswers {
  return {
    name: '',
    kind: 'percentage',
    percentage: 10,
    amount: null,
    needsCode: false,
    code: '',
    minimum: null,
    limit: null,
    days: { from: today, to: addDays(today, TWO_WEEKS) },
    terms: '',
  };
}

/** To go on with one that isn't out yet. */
export function answersFrom(promotion: Promotion): PromotionAnswers {
  const { kind, code = '', percentage, amount, minimum, limit } = promotion;
  return {
    name: promotion.name,
    kind: kind === 'amount' || kind === 'free-delivery' ? kind : 'percentage',
    percentage: percentage ?? null,
    amount: amount?.amount ?? null,
    needsCode: Boolean(code),
    code,
    minimum: minimum?.amount ?? null,
    limit: limit ?? null,
    days: {
      from: toDay(new Date(promotion.startsAt)),
      to: toDay(new Date(promotion.endsAt)),
    },
    terms: promotion.terms ?? '',
  };
}

/** The same once more, for as long as last time. */
export function answersAgain(
  promotion: Promotion,
  today: Day,
): PromotionAnswers {
  const answers = answersFrom(promotion);
  const { from, to } = answers.days ?? { from: today, to: today };
  return {
    ...answers,
    days: { from: today, to: addDays(today, daysBetween(from, to)) },
  };
}

export function problemsWith(
  answers: PromotionAnswers,
  today: Day,
): PromotionProblems {
  const { name, kind, percentage, amount, needsCode, code, days } = answers;
  return {
    ...(!name.trim() && { name: 'Give it a name' }),
    ...(kind === 'percentage' &&
      !(percentage && percentage > 0 && percentage <= 100) && {
        percentage: 'From 1 to 100 percent',
      }),
    ...(kind === 'amount' &&
      !(amount && amount > 0) && { amount: 'How much is it?' }),
    ...(needsCode &&
      !/^[A-Z0-9-]{3,20}$/.test(code) && {
        code: '3 to 20 letters and numbers, without spaces',
      }),
    ...(!days
      ? { days: 'Say from when to when' }
      : days.to < today && { days: 'That is over already' }),
  };
}

/** Only what belongs to its kind goes along. */
export function toPromotionDraft(
  answers: PromotionAnswers,
  currency: string,
): PromotionDraft {
  const { kind, percentage, amount, code, minimum, limit, days } = answers;
  const money = (sum: number | null) =>
    sum ? { amount: sum, currency } : undefined;
  return {
    name: answers.name.trim(),
    kind,
    percentage: kind === 'percentage' ? (percentage ?? undefined) : undefined,
    amount: kind === 'amount' ? money(amount) : undefined,
    code: answers.needsCode ? code : undefined,
    minimum: money(minimum),
    limit: limit || undefined,
    startsAt: `${days?.from ?? ''}${DAY_START}`,
    endsAt: `${days?.to ?? ''}${DAY_END}`,
    terms: answers.terms.trim() || undefined,
  };
}

/** `Spring clearance` and 20 percent make `SPRING20`. */
export function suggestCode({
  name,
  kind,
  percentage,
  amount,
}: PromotionAnswers): string {
  const word = name
    .normalize('NFD')
    .toUpperCase()
    .split(/\s+/)
    .map((part) => part.replace(/[^A-Z0-9]/g, ''))
    .find((part) => part.length > 2);
  const size =
    kind === 'percentage' ? percentage : kind === 'amount' ? amount : undefined;
  return `${(word ?? 'THANKS').slice(0, 12)}${size ? Math.round(size) : ''}`;
}
