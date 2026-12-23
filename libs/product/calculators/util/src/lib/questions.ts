import {
  anyNumber,
  defineOptions,
  text,
} from '@marketplace/core/configuration/util';
import { lines } from '@marketplace/product/basics/util';

const ANY = { standard: 0, min: -1e9, max: 1e9 };

const QUESTION = defineOptions({
  name: text('', 'Short name, for whatever counts with the answer'),
  label: text('', 'Question'),
  unit: text('', 'Unit, or “money”'),
  field: text('', 'Field that knows where to start, if there is one'),
  standard: anyNumber({ ...ANY, standard: 1 }, 'Where to start otherwise'),
  min: anyNumber(ANY, 'From'),
  max: anyNumber({ ...ANY, standard: 100 }, 'To'),
  step: anyNumber({ standard: 1, min: 0.001, max: 1e6 }, 'In steps of'),
});

/** Something people set with a slider, such as how far they drive in a year. */
export type Question = (typeof QUESTION)['standard'];

/** By the name of the question. */
export type Answers = Readonly<Record<string, number>>;

/** For the options of a widget: `asks: questions()`. */
export const questions = () => lines(QUESTION, 'What people can set');

/**
 * An answer for every question: what somebody said, or else what the listing
 * knows, or else what the market finds usual. Always one the slider can show.
 */
export function answersTo(
  asked: readonly Question[],
  said: Answers,
  known: (field: string) => number | undefined,
): Answers {
  return Object.fromEntries(
    asked.map(({ name, field, standard, min, max }) => {
      const answer =
        said[name] ?? (field ? known(field) : undefined) ?? standard;
      return [name, Math.min(max, Math.max(min, Number(answer)))];
    }),
  );
}

/** For what a browser remembered. */
export const readAnswers = (stored: unknown): Answers =>
  Object.fromEntries(
    Object.entries(Object(stored)).filter(
      (one): one is [string, number] => typeof one[1] === 'number',
    ),
  );
