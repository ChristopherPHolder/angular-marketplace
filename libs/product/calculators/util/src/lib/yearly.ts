import {
  anyNumber,
  defineOptions,
  text,
} from '@marketplace/core/configuration/util';
import { lines } from '@marketplace/product/basics/util';
import { Answers, Question } from './questions';

const FROM_ZERO = { standard: 0, min: 0, max: 1e9 };

const YEARLY = defineOptions({
  name: text('', 'What for'),
  field: text('', 'Field that says how much, if there is one'),
  amount: anyNumber(FROM_ZERO, 'How much otherwise'),
  usual: anyNumber(FROM_ZERO, 'How much others need, or 0'),
  uses: text('', 'Question it depends on. Nothing for the same every year'),
  per: anyNumber(
    { standard: 1, min: 0.001, max: 1e9 },
    'For how many of these it is, such as 100 for liters per 100 km',
  ),
  price: anyNumber({ ...FROM_ZERO, standard: 1 }, 'What one of it costs'),
  priceFrom: text('', 'Question that asks what one of it costs instead'),
});

/** Something that costs or earns money every year. */
export type Yearly = (typeof YEARLY)['standard'];

/** For the options of a widget: `costs: yearlyLines('What it costs')`. */
export const yearlyLines = (label: string) => lines(YEARLY, label);

export interface YearlyAmount {
  readonly name: string;
  readonly amount: number;
  /** The same with what others need, or as much as here where nobody said. */
  readonly usual: number;
}

/**
 * What each line comes to in a year. A line about a field the seller didn't fill
 * in is left out: nobody can count with it.
 */
export function yearlyAmounts(
  counted: readonly Yearly[],
  answers: Answers,
  known: (field: string) => number | undefined,
): readonly YearlyAmount[] {
  return counted.flatMap((line) => {
    const much = line.field ? known(line.field) : line.amount;
    if (much === undefined) return [];
    const times = line.uses ? (answers[line.uses] ?? 0) / line.per : 1;
    const price = answers[line.priceFrom] ?? line.price;
    const cost = (one: number) => one * times * price;
    return [
      { name: line.name, amount: cost(much), usual: cost(line.usual || much) },
    ];
  });
}

/**
 * Only questions that something counts with: nobody wants to say what petrol costs
 * them next to a car that needs none.
 */
export const questionsFor = (
  asked: readonly Question[],
  counted: readonly Yearly[],
  known: (field: string) => number | undefined,
): readonly Question[] => {
  const present = counted.filter(
    ({ field }) => !field || known(field) !== undefined,
  );
  return asked.filter(({ name, field }) =>
    present.some(
      (line) =>
        line.uses === name ||
        line.priceFrom === name ||
        (field !== '' && line.field === field),
    ),
  );
};

export const addUp = (amounts: readonly YearlyAmount[]): number =>
  amounts.reduce((sum, { amount }) => sum + amount, 0);

export const addUpUsual = (amounts: readonly YearlyAmount[]): number =>
  amounts.reduce((sum, { usual }) => sum + usual, 0);
