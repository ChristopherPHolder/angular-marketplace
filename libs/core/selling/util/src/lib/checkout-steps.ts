import {
  CheckoutRules,
  CheckoutStep,
} from '@marketplace/core/configuration/util';

/** A question, as whoever draws the form knows it. */
export interface KnownQuestion {
  readonly name: string;
  readonly required?: boolean;
}

/** A step of a form, such as a `FormStep` of the core. */
export interface KnownStep<Question extends KnownQuestion> {
  readonly name: string;
  readonly schema: { readonly fields: readonly Question[] };
}

/**
 * The steps in the order of the market, with the questions it asks. Those the
 * app can't do without stay, wherever a market forgot them: in the last step.
 *
 * @param needed the names of questions without which nobody can buy
 */
export function arrangeSteps<
  Question extends KnownQuestion,
  Step extends KnownStep<Question>,
>(
  { steps }: Pick<CheckoutRules, 'steps'>,
  known: readonly Step[],
  needed: readonly string[] = [],
): readonly Step[] {
  const chosen = steps?.filter(({ asks }) => asks.length);
  if (!chosen?.length) return known;
  const questions = new Map(
    known.flatMap(({ schema }) =>
      schema.fields.map((field) => [field.name, field] as const),
    ),
  );
  const asked = new Set(chosen.flatMap(namesIn));
  const forgotten = needed.filter((name) => !asked.has(name));
  return chosen
    .map((step, index) => {
      const isLast = index === chosen.length - 1;
      const asks = isLast
        ? [...step.asks, ...forgotten.map((name) => ({ name, required: true }))]
        : step.asks;
      const fields = asks.flatMap(({ name, required = false }) => {
        const question = questions.get(name);
        const isNeeded = needed.includes(name);
        return question
          ? [{ ...question, required: required || isNeeded }]
          : [];
      });
      return { ...known[0], name: step.name, schema: { fields } } as Step;
    })
    .filter(({ schema }) => schema.fields.length);
}

const namesIn = ({ asks }: CheckoutStep) => asks.map(({ name }) => name);
